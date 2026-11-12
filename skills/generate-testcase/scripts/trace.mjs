#!/usr/bin/env node
// generate-testcase — Bước Verify: đối chiếu AC từ kết quả test (kể cả TC ẩn) và mutation score; in phản hồi gọn cho Agent Dev.
// Usage: node trace.mjs [projectDir] --report .testrun/all.json [--report e2e.json] [--mutation reports/mutation/mutation.json]
//                       [--out docs/testing/TEST_REPORT.md] [--feedback] [--json]
// --feedback : chỉ in TC HIỂN fail (tên, expected/actual rút gọn) để gửi Agent Dev; TC ẩn chỉ báo "có TC ẩn fail ở AC-xxx".
// Exit: 0 = mọi AC tier 1–2 Đạt; 1 = còn AC Không đạt / Chưa kiểm; 2 = lỗi đầu vào.

import fs from "node:fs";
import path from "node:path";
import { parseArgs, fail, readText, loadYaml, toList, withDefaults, walk, readTestReport, TEST_FILE, TC_ID, today } from "./lib.mjs";

const args = parseArgs(process.argv.slice(2));
const root = path.resolve(args._[0] ?? ".");
const matrixPath = path.resolve(root, args.matrix ?? "docs/testing/test-matrix.yaml");
if (!fs.existsSync(matrixPath)) fail(`Không thấy ma trận: ${matrixPath}`);
const M = (await loadYaml(matrixPath, root)) ?? {};
const cfg = withDefaults(M.config);
const rel = (p) => path.relative(root, p).replaceAll("\\", "/");
const reports = toList(args.report);
if (!reports.length) fail("Cần --report <file JSON kết quả test> (chạy đủ cả TC ẩn).");
const results = reports.flatMap((r) => readTestReport(path.resolve(root, r)));

const acs = toList(M.acs).filter((a) => a?.id);
const tcs = [...toList(M.tcs), ...toList(M.journeys).map((j) => ({ ...j, ac: j.acs, hidden: false, level: "e2e" }))].filter((t) => t?.id);
const smoke = new Set(toList(M.smoke));

// TC → file (quét mã test), phát hiện TC lạ / TC chưa có mã
const codeIds = new Map();
for (const d of [...new Set(Object.values(cfg.paths))]) {
  for (const f of walk(path.resolve(root, d), TEST_FILE)) {
    for (const m of readText(f).matchAll(TC_ID)) (codeIds.get(m[1]) ?? codeIds.set(m[1], new Set()).get(m[1])).add(rel(f));
  }
}
const matrixIds = new Set(tcs.map((t) => t.id));
const orphanCode = [...codeIds.keys()].filter((id) => !matrixIds.has(id));
const noCode = tcs.filter((t) => !codeIds.has(t.id)).map((t) => t.id);

// Trạng thái TC
const tcState = new Map();
for (const tc of tcs) {
  const hits = results.filter((r) => new RegExp(`\\b${tc.id}\\b`).test(r.name));
  let st = "missing";
  if (hits.some((h) => h.status === "failed")) st = "fail";
  else if (hits.length && hits.every((h) => h.status === "passed")) st = "pass";
  else if (hits.some((h) => h.status === "skipped")) st = "skipped";
  tcState.set(tc.id, { st, hits, tc });
}

// Mutation score theo module (Stryker mutation.json)
let mutation = null;
if (args.mutation) {
  const mj = JSON.parse(readText(path.resolve(root, args.mutation)));
  const modules = cfg.modules ?? {};
  const score = (filter) => {
    let det = 0, und = 0;
    for (const [f, v] of Object.entries(mj.files ?? {})) {
      if (!filter(f.replaceAll("\\", "/"))) continue;
      for (const m of v.mutants ?? []) {
        if (["Killed", "Timeout"].includes(m.status)) det++;
        else if (["Survived", "NoCoverage"].includes(m.status)) und++;
      }
    }
    return det + und ? Math.round((det / (det + und)) * 1000) / 10 : null;
  };
  mutation = { overall: score(() => true), modules: {} };
  for (const [mod, dirs] of Object.entries(modules)) mutation.modules[mod] = score((f) => toList(dirs).some((d) => f.includes(String(d).replace(/^\.\//, ""))));
}
const mutScore = (ac) => (mutation ? (ac.module && mutation.modules[ac.module] != null ? mutation.modules[ac.module] : mutation.overall) : null);

// Trạng thái AC
const rows = [];
for (const ac of acs) {
  const t = Number(ac.tier);
  const cov = tcs.filter((x) => toList(x.ac).includes(ac.id));
  const states = cov.map((x) => tcState.get(x.id));
  let status, note = "";
  if ((ac.lint ?? "pass") === "blocked") { status = "Mơ hồ"; note = "AC chưa qua cổng, trả BA/PO"; }
  else if (!cov.length) {
    if (t === 3) { status = "Chưa kiểm riêng"; note = smoke.has(ac.id) ? "nằm trong smoke" : ac.covered_by ? `covered_by: ${ac.covered_by}` : "tier 3"; }
    else { status = "Chưa kiểm"; note = "không có TC — chặn merge"; }
  } else if (states.some((s) => s.st === "fail")) {
    status = "Không đạt";
    const hv = states.filter((s) => s.st === "fail" && s.tc.hidden);
    // TC hiển cùng FR đều pass mà TC ẩn fail → code có thể bám test thay vì hành vi
    const frVisible = [...tcState.values()].filter(
      (s) => !s.tc.hidden && toList(s.tc.ac).some((a) => (acs.find((x) => x.id === a)?.fr ?? "") === (ac.fr ?? "")),
    );
    note = `${states.filter((s) => s.st === "fail").map((s) => s.tc.id).join(", ")} fail`;
    if (hv.length && frVisible.length && frVisible.every((s) => s.st === "pass")) note += " · TC ẩn fail khi mọi TC hiển cùng FR pass → nghi code bám test thay vì hành vi";
  } else if (states.some((s) => s.st !== "pass")) {
    status = "Chưa kiểm";
    note = `${states.filter((s) => s.st !== "pass").map((s) => `${s.tc.id} ${s.st === "missing" ? "không chạy" : s.st}`).join(", ")}`;
  } else {
    status = "Đạt";
    if (t === 1) {
      const ms = mutScore(ac);
      if (ms == null) { status = "Chờ mutation"; note = "TC đạt, chưa có mutation score"; }
      else if (ms < cfg.mutation_threshold) { status = "Không đạt"; note = `mutation ${ms}% < ${cfg.mutation_threshold}% — xem mutant sống sót để bổ sung TC`; }
      else note = `mutation ${ms}%`;
    }
  }
  const files = [...new Set(cov.flatMap((x) => [...(codeIds.get(x.id) ?? [])]))];
  rows.push({ ac: ac.id, fr: ac.fr ?? "", tier: t, status, note, tcs: cov.map((x) => x.id), files });
}

const by = (t, s) => rows.filter((r) => r.tier === t && r.status === s).length;
const STATUSES = ["Đạt", "Không đạt", "Chưa kiểm", "Chờ mutation", "Mơ hồ", "Chưa kiểm riêng"];
const blocking = rows.filter((r) => r.tier <= 2 && r.status !== "Đạt");

if (args.feedback) {
  const o = ["Phản hồi cho Agent Dev (chỉ TC hiển; không gửi nội dung TC ẩn):"];
  for (const { st, hits, tc } of tcState.values()) {
    if (st !== "fail") continue;
    if (tc.hidden) continue;
    const msg = hits.filter((h) => h.status === "failed").flatMap((h) => h.messages).join("\n");
    const brief = msg.split("\n").filter((l) => /expected|received|Expected|Received|Error|AssertionError|Counterexample/.test(l)).slice(0, 6).map((l) => l.trim().slice(0, 200));
    o.push(`- ${tc.id} (${toList(tc.ac).join(", ")}) ${hits[0]?.file ?? ""}`, ...brief.map((b) => `    ${b}`));
  }
  const hiddenFail = rows.filter((r) => r.note.includes("TC ẩn"));
  for (const r of hiddenFail) o.push(`- Có TC ẩn fail ở ${r.ac}: đọc lại chữ AC, làm đúng hành vi chứ không làm theo test hiển.`);
  if (o.length === 1) o.push("- Không có TC hiển nào fail.");
  console.log(o.join("\n"));
  process.exit(blocking.length ? 1 : 0);
}

const summary = { date: today(), rows, mutation, orphan_code: orphanCode, no_code: noCode, blocking: blocking.map((r) => r.ac) };
if (args.out) {
  const out = path.resolve(root, args.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(), "utf8");
}
if (args.json) console.log(JSON.stringify(summary, null, 2));
else {
  const o = [`AC tier 1–2 chưa đạt: ${blocking.length}${blocking.length ? ` (${blocking.map((r) => `${r.ac} ${r.status}`).join(", ")})` : ""}`];
  for (const t of [1, 2, 3]) o.push(`tier ${t}: ${STATUSES.map((s) => `${s} ${by(t, s)}`).filter((x) => !x.endsWith(" 0")).join(" · ") || "—"}`);
  if (mutation) o.push(`mutation: tổng ${mutation.overall ?? "—"}%${Object.keys(mutation.modules).length ? " · " + Object.entries(mutation.modules).map(([k, v]) => `${k} ${v ?? "—"}%`).join(" · ") : ""}`);
  if (noCode.length) o.push(`TC trong ma trận chưa có mã: ${noCode.join(", ")}`);
  if (orphanCode.length) o.push(`ID trong mã test không có trong ma trận: ${orphanCode.join(", ")}`);
  if (args.out) o.push(`Đã ghi báo cáo: ${args.out}`);
  console.log(o.join("\n"));
}
process.exit(blocking.length ? 1 : 0);

function render() {
  const L = [`# TEST REPORT — ${path.basename(root)}`, "", `> Sinh bởi \`trace.mjs\` ngày ${today()} từ ${reports.map((r) => `\`${r}\``).join(", ")}${args.mutation ? ` và \`${args.mutation}\`` : ""}.`, ""];
  L.push("## 1. Summary by Tier", "", "| Tier | " + STATUSES.join(" | ") + " |", "|---|" + STATUSES.map(() => "---").join("|") + "|");
  for (const t of [1, 2, 3]) L.push(`| ${t} | ${STATUSES.map((s) => by(t, s)).join(" | ")} |`);
  L.push("", `**Merge:** ${blocking.length ? `chặn — ${blocking.length} AC tier 1–2 chưa Đạt` : "được — mọi AC tier 1–2 Đạt"}.`, "");
  const t1bad = rows.filter((r) => r.tier === 1 && r.status !== "Đạt");
  L.push("## 2. Tier 1 Not Passed", "");
  if (t1bad.length) { L.push("| AC | Trạng thái | Ghi chú |", "|---|---|---|"); for (const r of t1bad) L.push(`| ${r.ac} | ${r.status} | ${r.note} |`); }
  else L.push("Không có.");
  L.push("", "## 3. Mutation", "", mutation ? `Tổng ${mutation.overall ?? "—"}% (ngưỡng ${cfg.mutation_threshold}%)${Object.entries(mutation.modules).map(([k, v]) => ` · ${k}: ${v ?? "—"}%`).join("")}` : "Chưa chạy mutation.");
  const over = toList(M.acs).filter((a) => a?.over_cap_reason);
  L.push("", "## 4. Over-cap Test Cases", "", over.length ? over.map((a) => `- ${a.id}: ${a.over_cap_reason} (${a.over_cap_evidence})`).join("\n") : "Không có.");
  const qs = toList(M.questions).filter((q) => (q.status ?? "open") === "open");
  L.push("", "## 5. Open AC Questions", "", qs.length ? qs.map((q) => `- ${q.id} (${toList(q.acs ?? q.ac ?? q.fr).join(", ")}): ${q.issue}`).join("\n") : "Không có.");
  if (noCode.length || orphanCode.length) L.push("", "## 6. Trace Gaps", "", ...(noCode.length ? [`- TC chưa có mã: ${noCode.join(", ")}`] : []), ...(orphanCode.length ? [`- ID trong mã test không có trong ma trận: ${orphanCode.join(", ")}`] : []));
  L.push("", "## Appendix — RTM Rows (cột Test, Kết quả của TRACEABILITY.md)", "", "| AC | Tier | Test | Kết quả | Ghi chú |", "|---|---|---|---|---|");
  for (const r of rows) L.push(`| ${r.ac} | ${r.tier} | ${r.files.length ? r.files.map((f) => `\`${f}\``).join(", ") + " › " + r.tcs.join(", ") : r.tcs.join(", ") || "—"} | ${r.status} | ${r.note} |`);
  L.push("");
  return L.join("\n");
}
