#!/usr/bin/env node
// generate-testcase — Bước 4: kiểm ma trận testcase theo schema, ngân sách, độ phủ, quy tắc tier 1; sinh bảng duyệt.
// Usage: node matrix-check.mjs [projectDir] [--matrix docs/testing/test-matrix.yaml] [--brd docs/BRD.md]
//                              [--write-review [docs/testing/TEST_REVIEW.md]] [--json]
// Exit: 0 = không có lỗi (có thể còn cảnh báo); 1 = có lỗi; 2 = không đọc được file.

import fs from "node:fs";
import path from "node:path";
import {
  parseArgs, fail, readText, loadYaml, extractAcs, toList, withDefaults, techList, tierFrom,
  TECHS, KINDS, LEVELS, shortHash, today, norm,
} from "./lib.mjs";

const args = parseArgs(process.argv.slice(2));
const root = path.resolve(args._[0] ?? ".");
const matrixPath = path.resolve(root, args.matrix ?? "docs/testing/test-matrix.yaml");
const brdPath = path.resolve(root, args.brd ?? "docs/BRD.md");
if (!fs.existsSync(matrixPath)) fail(`Không thấy ma trận: ${matrixPath}`);

let M;
try { M = (await loadYaml(matrixPath, root)) ?? {}; } catch (e) { fail(`Không đọc được ma trận: ${e.message}`); }
const cfg = withDefaults(M.config);
const acs = toList(M.acs);
const tcs = toList(M.tcs);
const journeys = toList(M.journeys);
const smoke = new Set(toList(M.smoke));
const fixtures = M.fixtures && typeof M.fixtures === "object" ? M.fixtures : null;
const questions = toList(M.questions);

const errors = [];
const warns = [];
const E = (where, msg) => errors.push(`${where}: ${msg}`);
const W = (where, msg) => warns.push(`${where}: ${msg}`);

// ---------- AC ----------
const acMap = new Map();
for (const ac of acs) {
  if (!ac?.id) { E("acs", "có AC thiếu id"); continue; }
  if (acMap.has(ac.id)) E(ac.id, "trùng id trong acs");
  acMap.set(ac.id, ac);
  const lint = ac.lint ?? "pass";
  if (!["pass", "blocked"].includes(lint)) E(ac.id, `lint phải là pass | blocked (đang là ${lint})`);
  if (lint === "blocked") {
    if (!questions.some((q) => toList(q.acs ?? q.ac).includes(ac.id))) W(ac.id, "lint blocked nhưng chưa có câu hỏi nào trong questions");
    continue;
  }
  if (ac.hash == null || ac.hash === "") W(ac.id, "thiếu hash (lấy từ ac-extract.mjs)");
  else if (typeof ac.hash !== "string") W(ac.id, "hash phải đặt trong dấu nháy (\"...\") để không bị đọc thành số");
  if (![1, 2, 3].includes(Number(ac.tier))) { E(ac.id, "tier phải là 1, 2 hoặc 3"); continue; }
  if (!ac.tier_reason) E(ac.id, "thiếu tier_reason (lý do một dòng)");
  const calc = tierFrom(ac, cfg);
  if (calc === null) E(ac.id, "thiếu điểm i (tác động) hoặc l (khả năng lỗi), thang 1–5");
  else if (calc !== Number(ac.tier) && !ac.tier_override_reason)
    E(ac.id, `tier ${ac.tier} lệch với điểm (i=${ac.i}, l=${ac.l}${toList(ac.critical).length ? ", critical" : ""} → tier ${calc}); sửa điểm hoặc ghi tier_override_reason`);
  if (ac.type && !["functional", "nfr", "security", "ai"].includes(ac.type)) W(ac.id, `type lạ: ${ac.type}`);
  if (!ac.fr) W(ac.id, "thiếu fr");
}

// ---------- So với BRD (ma trận có lỗi thời không) ----------
let brdAcs = null;
if (fs.existsSync(brdPath)) {
  brdAcs = extractAcs(readText(brdPath));
  for (const b of brdAcs) {
    const a = acMap.get(b.id);
    if (!a) E(b.id, "có trong BRD nhưng chưa có trong ma trận (chạy lại tăng dần)");
    else if (a.hash != null && String(a.hash) !== b.hash) {
      const hit = toList(M.tcs).filter((t) => toList(t?.ac).includes(b.id)).map((t) => t.id);
      E(b.id, `AC đã đổi trong BRD (hash ${a.hash} → ${b.hash}); sinh lại ${hit.length ? hit.join(", ") : "TC của AC này"}, cập nhật hash, xoá approved`);
    }
  }
  const inBrd = new Set(brdAcs.map((b) => b.id));
  for (const a of acs) if (a?.id && !inBrd.has(a.id)) W(a.id, "không còn trong BRD; người duyệt xác nhận rồi gỡ AC và TC liên quan");
}

// ---------- TC ----------
const tcIds = new Set();
const byPrimary = new Map();
const covered = new Map(); // ac -> [tc ids]
const dupKey = new Map();
// Biểu thức chỉ gồm ký tự ASCII, có toán tử và có tên biến/hàm → nghi là tính expected bằng code.
const COMPUTED = { test: (s) => /^[\w\s.()+\-*/]+$/.test(s) && /[+*/(]|\s-\s/.test(s) && /[A-Za-z_]/.test(s) };
const VAGUE_THEN = /bình thường|hoạt động (tốt|đúng)?$|thành công$|như mong đợi|đúng như|hợp lý|ok$/i;
const GENERIC_CATCH = /^(kiểm tra|test|đảm bảo|xác nhận)\b.{0,15}$|^(lỗi|bug|sai)$/i;

for (const tc of tcs) {
  const id = tc?.id;
  if (!id) { E("tcs", "có TC thiếu id"); continue; }
  if (tcIds.has(id)) E(id, "trùng id");
  tcIds.add(id);
  const acList = toList(tc.ac);
  if (!acList.length) { E(id, "thiếu ac (truy vết bắt buộc)"); continue; }
  const primary = acList[0];
  const pac = acMap.get(primary);
  for (const a of acList) {
    if (!acMap.has(a)) E(id, `ac ${a} không có trong acs`);
    else if ((acMap.get(a).lint ?? "pass") === "blocked") E(id, `${a} đang lint blocked — không sinh TC cho AC chưa qua cổng`);
    (covered.get(a) ?? covered.set(a, []).get(a)).push(id);
  }
  const num = primary.match(/^AC-(\d+)/)?.[1];
  if (/^TC-/.test(id) && num && !new RegExp(`^TC-${num}-[a-z]+$`).test(id)) E(id, `id phải dạng TC-${num}-<chữ> theo AC chính ${primary}`);
  if (!/^(TC-\d+-[a-z]+|EV-\d+-\d+)$/.test(id)) E(id, "id phải dạng TC-<số AC>-<chữ> hoặc EV-<số AC>-<nn>");
  (byPrimary.get(primary) ?? byPrimary.set(primary, []).get(primary)).push(tc);

  for (const f of ["tier", "tech", "kind", "level", "catches"]) if (tc[f] === undefined || tc[f] === null || tc[f] === "") E(id, `thiếu ${f}`);
  if (pac && Number(tc.tier) !== Number(pac.tier)) E(id, `tier ${tc.tier} khác tier của ${primary} (${pac.tier})`);
  const techs = techList(tc.tech);
  for (const t of techs) if (!TECHS.includes(t)) E(id, `tech lạ: ${t} (dùng ${TECHS.join(" | ")})`);
  if (tc.kind && !KINDS.includes(tc.kind)) E(id, `kind lạ: ${tc.kind} (dùng ${KINDS.join(" | ")})`);
  if (tc.level && !LEVELS.includes(tc.level)) E(id, `level lạ: ${tc.level} (dùng ${LEVELS.join(" | ")})`);
  if (tc.catches && (String(tc.catches).length < 12 || GENERIC_CATCH.test(String(tc.catches).trim())))
    W(id, `catches quá chung chung: "${tc.catches}" — ghi rõ lỗi nào lọt nếu bỏ TC này`);
  if (typeof tc.hidden !== "boolean") W(id, "thiếu hidden: true | false");

  const isEval = techs.includes("EVAL");
  if (isEval) {
    if (!toList(tc.checks).length) E(id, "TC EVAL cần checks");
    if (!(tc.input || tc.dataset)) E(id, "TC EVAL cần input hoặc dataset");
    if (!tc.runs) W(id, "TC EVAL nên có runs (3–5)");
    if (tc.pass_rate === undefined) E(id, "TC EVAL cần pass_rate");
  } else {
    if (!tc.then || (typeof tc.then === "object" && !Object.keys(tc.then).length)) E(id, "thiếu then (hằng số lấy từ AC)");
    if (tc.given === undefined) W(id, "thiếu given (fixture có tên + tham số)");
    if (tc.when === undefined) W(id, "thiếu when");
    const thenVals = typeof tc.then === "object" && tc.then ? Object.entries(tc.then) : [["then", tc.then]];
    for (const [k, v] of thenVals) {
      const s = String(v ?? "");
      if (typeof v === "string" && tc.kind !== "invariant" && COMPUTED.test(s))
        W(id, `then.${k} = "${s}" có vẻ là phép tính — then phải là hằng số lấy từ AC`);
      if (VAGUE_THEN.test(s.trim())) E(id, `then.${k} = "${s}" không đo được`);
    }
  }
  const fx = tc.given && typeof tc.given === "object" ? tc.given.fixture : null;
  if (fx && fixtures && !(fx in fixtures)) W(id, `fixture "${fx}" chưa khai báo trong fixtures`);
  const key = [primary, tc.kind, JSON.stringify(tc.given ?? null), JSON.stringify(tc.when ?? tc.input ?? null)].join("|");
  if (dupKey.has(key)) E(id, `trùng kịch bản với ${dupKey.get(key)} (cùng AC, kind, given, when) — gộp lại`);
  else dupKey.set(key, id);
}

for (const j of journeys) {
  if (!j?.id || !/^E2E-\d+$/.test(j.id)) E(j?.id ?? "journeys", "id journey phải dạng E2E-<nn>");
  if (!toList(j.acs).length) E(j.id, "journey thiếu acs");
  if (!j.catches) E(j.id, "journey thiếu catches");
  for (const a of toList(j.acs)) {
    if (!acMap.has(a)) E(j.id, `ac ${a} không có trong acs`);
    (covered.get(a) ?? covered.set(a, []).get(a)).push(j.id);
  }
}
if (journeys.length > 3) W("journeys", `${journeys.length} journey E2E — mặc định 1–3 cho cả dự án`);

// ---------- Ngân sách, độ phủ, quy tắc tier 1 ----------
const acStats = [];
const frT1 = new Map();
for (const ac of acs) {
  if (!ac?.id || (ac.lint ?? "pass") === "blocked") continue;
  const t = Number(ac.tier);
  const own = byPrimary.get(ac.id) ?? [];
  const b = cfg.budget[`t${t}`] ?? { typical: 0, cap: 0 };
  if (own.length > b.cap) {
    if (!ac.over_cap_reason) E(ac.id, `${own.length} TC vượt trần ${b.cap} của tier ${t}; ghi over_cap_reason và over_cap_evidence (bug | mutant | reviewer)`);
    else if (!["bug", "mutant", "reviewer"].includes(ac.over_cap_evidence)) E(ac.id, "over_cap_evidence phải là bug | mutant | reviewer");
  }
  const cov = covered.get(ac.id) ?? [];
  if (t <= 2 && !cov.length) E(ac.id, `tier ${t} chưa có TC nào (Chưa kiểm — chặn merge)`);
  if (t === 3 && !cov.length && !smoke.has(ac.id) && !ac.covered_by) W(ac.id, "tier 3 chưa nằm trong smoke, journey hay covered_by");
  if (t === 1) {
    const fr = ac.fr || "?";
    (frT1.get(fr) ?? frT1.set(fr, []).get(fr)).push(ac);
    const allCov = tcs.filter((x) => toList(x.ac).includes(ac.id));
    if (allCov.length && allCov.every((x) => x.hidden === true)) W(ac.id, "mọi TC của AC này đều ẩn — Agent Dev không có test hiển để làm Green (chấp nhận nếu cố ý)");
  }
  const brd = brdAcs?.find((x) => x.id === ac.id);
  if (t === 1 && brd && /(\d[\d.,]*\s*(đến|tới|-|–)\s*\d)|≥|≤|>=|<=|tối thiểu|tối đa|dưới|trên|ít nhất|không quá|vượt/i.test(`${brd.given} ${brd.when} ${brd.then}`)) {
    const bva = (covered.get(ac.id) ?? []).map((x) => tcs.find((y) => y.id === x)).filter((x) => x && (x.kind === "boundary" || techList(x.tech).includes("BVA") || techList(x.tech).includes("PBT")));
    if (bva.length < 2 && !ac.boundary_note) W(ac.id, "AC tier 1 có điều kiện số/khoảng nhưng < 2 TC biên (BVA/PBT); kiểm biên hai phía hoặc ghi boundary_note");
  }
  const tcHash = shortHash(JSON.stringify({ tier: ac.tier, tcs: own.map(({ file, status, ...rest }) => rest) }));
  acStats.push({ ac, t, own: own.length, cap: b.cap, typical: b.typical, cov: cov.length, tcHash });
}
for (const [fr, list] of frT1) {
  const ids = new Set(list.map((a) => a.id));
  const own = tcs.filter((x) => ids.has(toList(x.ac)[0]));
  if (!own.some((x) => ["reject", "error", "authz", "eval"].includes(x.kind))) E(fr, "FR có AC tier 1 nhưng không có TC từ chối / lỗi / phân quyền nào");
  const hidden = own.filter((x) => x.hidden === true || Number(x.hidden_split) > 0).length;
  if (hidden < cfg.holdout.per_t1_fr) E(fr, `cần ít nhất ${cfg.holdout.per_t1_fr} TC ẩn (hidden: true) cho FR tier 1, đang có ${hidden}`);
}

// ---------- Duyệt ----------
const needApproval = acStats.filter((s) => s.t === 1 || (s.t === 2 && cfg.tier2_review === "all"));
const pending = [];
const stale = [];
for (const s of needApproval) {
  const ap = s.ac.approved;
  if (!ap || !ap.tc_hash) pending.push(s);
  else if (String(ap.tc_hash) !== s.tcHash) stale.push(s);
}

// ---------- Tổng hợp ----------
const live = acStats;
const A = [1, 2, 3].map((t) => live.filter((s) => s.t === t).length);
const blocked = acs.filter((a) => (a?.lint ?? "pass") === "blocked").map((a) => a.id);
const est = Math.round(3 * A[0] + 1.5 * A[1] + 0.5 * A[2] + journeys.length);
const actual = tcs.length + journeys.length;
const hiddenCount = tcs.filter((x) => x.hidden === true).length;
const gate = errors.length
  ? "CHƯA ĐẠT — sửa lỗi ma trận"
  : pending.length || stale.length
    ? `CHỜ DUYỆT — ${pending.length + stale.length} AC cần người duyệt${stale.length ? ` (${stale.length} AC duyệt đã cũ vì ma trận đổi)` : ""}`
    : "SẴN SÀNG PHA 2 — sinh mã test và chạy Red";

const summary = {
  matrix: path.relative(root, matrixPath).replaceAll("\\", "/"),
  gate,
  acs: { tier1: A[0], tier2: A[1], tier3: A[2], blocked },
  tcs: tcs.length, journeys: journeys.length, hidden: hiddenCount, estimate: est,
  errors, warnings: warns,
  approval: [...pending, ...stale].map((s) => ({ ac: s.ac.id, tier: s.t, tc_hash: s.tcHash, state: s.ac.approved ? "stale" : "pending" })),
};

if (args["write-review"]) {
  const out = path.resolve(root, typeof args["write-review"] === "string" ? args["write-review"] : "docs/testing/TEST_REVIEW.md");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, renderReview(), "utf8");
  summary.review_file = path.relative(root, out).replaceAll("\\", "/");
}

if (args.json) console.log(JSON.stringify(summary, null, 2));
else {
  const o = [];
  o.push(`Cổng: ${gate}`);
  o.push(`AC: tier1 ${A[0]} · tier2 ${A[1]} · tier3 ${A[2]} · blocked ${blocked.length}${blocked.length ? ` (${blocked.join(", ")})` : ""}`);
  o.push(`TC: ${tcs.length} (ẩn ${hiddenCount}) + journey ${journeys.length} = ${actual} · ước lượng N≈${est}`);
  if (errors.length) o.push("", `Lỗi (${errors.length}):`, ...errors.map((x) => `  ✖ ${x}`));
  if (warns.length) o.push("", `Cảnh báo (${warns.length}):`, ...warns.map((x) => `  ⚠ ${x}`));
  if (summary.approval.length) o.push("", "Cần duyệt (ghi approved: {by, date, tc_hash} vào AC sau khi người duyệt đồng ý):", ...summary.approval.map((a) => `  ${a.ac} tier ${a.tier} tc_hash: "${a.tc_hash}"${a.state === "stale" ? " (duyệt cũ)" : ""}`));
  if (summary.review_file) o.push("", `Đã ghi bảng duyệt: ${summary.review_file}`);
  console.log(o.join("\n"));
}
process.exit(errors.length ? 1 : 0);

// ---------- Bảng duyệt ----------
function cell(v) {
  if (v === undefined || v === null) return "—";
  if (typeof v === "object") return Array.isArray(v) ? v.map(cell).join(", ") : Object.entries(v).map(([k, x]) => `${k}=${cell(x)}`).join(", ");
  return String(v).replace(/\|/g, "\\|").replace(/\n/g, " ");
}
function renderReview() {
  const L = [];
  const proj = path.basename(root);
  L.push(`# TEST REVIEW — ${proj}`, "");
  L.push(`> Sinh tự động từ \`${summary.matrix}\` bởi \`matrix-check.mjs\` ngày ${today()}. Không sửa tay: sửa ma trận rồi chạy lại.`);
  L.push("> File có TC ẩn (holdout): dành cho người duyệt, Agent Dev không đọc.", "");
  L.push("## 1. Summary", "");
  L.push(`- **Cổng:** ${gate}`);
  L.push(`- **AC:** tier 1: ${A[0]} · tier 2: ${A[1]} · tier 3: ${A[2]} · chờ làm rõ: ${blocked.length}`);
  L.push(`- **TC:** ${tcs.length} (ẩn ${hiddenCount}) + ${journeys.length} journey E2E = ${actual}; ước lượng lập kế hoạch N ≈ 3·A1 + 1,5·A2 + 0,5·A3 + J = ${est}`);
  L.push(`- **Kiểm tra máy:** ${errors.length} lỗi, ${warns.length} cảnh báo`, "");
  if (summary.approval.length) {
    L.push("## 2. Need Approval — Cần duyệt", "");
    L.push("Người duyệt xác nhận: tier và lý do đúng nghiệp vụ; mỗi lớp, biên, luật đúng với AC; `then` đúng chữ AC; không thiếu rủi ro quan trọng.", "");
    L.push("| AC | Tier | tc_hash | Trạng thái |", "|---|---|---|---|");
    for (const a of summary.approval) L.push(`| ${a.ac} | ${a.tier} | \`${a.tc_hash}\` | ${a.state === "stale" ? "Duyệt cũ — ma trận đã đổi" : "Chờ duyệt"} |`);
    L.push("");
  }
  L.push("## 3. Acceptance Criteria & Risk", "");
  L.push("| AC | FR | Loại | I×L=R | Tier | Lý do | Lint | TC / trần | Duyệt |", "|---|---|---|---|---|---|---|---|---|");
  for (const ac of acs) {
    if (!ac?.id) continue;
    const s = acStats.find((x) => x.ac === ac);
    const r = ac.i && ac.l ? `${ac.i}×${ac.l}=${ac.i * ac.l}` : "—";
    const ap = ac.approved?.tc_hash ? (s && String(ac.approved.tc_hash) === s.tcHash ? `${cell(ac.approved.by)} ${cell(ac.approved.date)}` : "cũ") : "—";
    L.push(`| ${ac.id} | ${cell(ac.fr)} | ${cell(ac.type ?? "functional")} | ${r} | ${cell(ac.tier)} | ${cell(ac.tier_reason)} | ${cell(ac.lint ?? "pass")} | ${s ? `${s.own} / ${s.cap}` : "—"} | ${ap} |`);
  }
  L.push("", "## 4. Test Case Matrix", "");
  L.push("| TC | AC | Mức | Kỹ thuật | Loại | Bắt lỗi gì | Given / When → Then | Ẩn |", "|---|---|---|---|---|---|---|---|");
  for (const tc of tcs) {
    const gwt = techList(tc.tech).includes("EVAL")
      ? `${cell(tc.input ?? tc.dataset)} → ${toList(tc.checks).map(cell).join("; ")} (runs ${cell(tc.runs)}, pass ≥ ${cell(tc.pass_rate)})`
      : `${cell(tc.given)} / ${cell(tc.when)} → ${cell(tc.then)}`;
    L.push(`| ${tc.id} | ${toList(tc.ac).join(", ")} | ${cell(tc.level)} | ${techList(tc.tech).join("+")} | ${cell(tc.kind)} | ${cell(tc.catches)} | ${gwt} | ${tc.hidden ? "Có" : "Không"} |`);
  }
  L.push("", "## 5. E2E Journeys & Smoke", "");
  if (journeys.length) {
    L.push("| Journey | AC | Bắt lỗi gì | Luồng |", "|---|---|---|---|");
    for (const j of journeys) L.push(`| ${j.id} | ${toList(j.acs).join(", ")} | ${cell(j.catches)} | ${cell(j.flow)} |`);
  } else L.push("Không có journey.");
  L.push("", `Smoke (tier 3, không có TC riêng): ${smoke.size ? [...smoke].join(", ") : "—"}`);
  L.push("", "## 6. Open Questions — Câu hỏi về AC", "");
  if (questions.length) {
    L.push("| Q | AC / FR | Quy tắc | Vấn đề | Đề xuất | Trạng thái |", "|---|---|---|---|---|---|");
    for (const q of questions) L.push(`| ${cell(q.id)} | ${cell(q.acs ?? q.ac ?? q.fr)} | ${cell(q.rule)} | ${cell(q.issue)} | ${cell(q.proposal)} | ${cell(q.status ?? "open")} |`);
  } else L.push("Không có.");
  L.push("", "## 7. Machine Checks", "");
  if (!errors.length && !warns.length) L.push("Không có lỗi hay cảnh báo.");
  for (const x of errors) L.push(`- ✖ ${x}`);
  for (const x of warns) L.push(`- ⚠ ${x}`);
  L.push("");
  return L.join("\n");
}
