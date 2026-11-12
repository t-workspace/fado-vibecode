#!/usr/bin/env node
// generate-testcase — Bước 1: trích AC từ BRD, băm nội dung, so với ma trận cũ, gắn cờ AC lint (gợi ý).
// Usage: node ac-extract.mjs [projectDir] [--brd docs/BRD.md] [--matrix docs/testing/test-matrix.yaml] [--all] [--json]
// In ra: phiên bản BRD, AC mới / đổi / giữ / bỏ, nội dung các AC cần xử lý, cờ lint, Q-ID tiếp theo.
// Chỉ đọc. Exit 0 = đọc được; 2 = không thấy BRD hoặc không có bảng AC.

import fs from "node:fs";
import path from "node:path";
import { parseArgs, fail, readText, extractAcs, frontmatter, maxQ, loadYaml, toList } from "./lib.mjs";

const args = parseArgs(process.argv.slice(2));
const root = path.resolve(args._[0] ?? ".");
const brdPath = path.resolve(root, args.brd ?? "docs/BRD.md");
const matrixPath = path.resolve(root, args.matrix ?? "docs/testing/test-matrix.yaml");
const designPath = path.resolve(root, "docs/SYSTEM_DESIGN.md");

if (!fs.existsSync(brdPath)) fail(`Không thấy BRD: ${brdPath}. Truyền --brd <đường dẫn>.`);
const brd = readText(brdPath);
const fm = frontmatter(brd);
const acs = extractAcs(brd);
if (!acs.length) fail("Không tìm thấy bảng AC (bảng có cột Given / When / Then và dòng AC-xxx). Đọc tay BRD Phần 5.");

let matrix = null;
if (fs.existsSync(matrixPath)) {
  try { matrix = await loadYaml(matrixPath, root); } catch (e) { fail(`Không đọc được ma trận: ${e.message}`); }
}
const old = new Map(toList(matrix?.acs).map((a) => [a.id, a]));

// ---------- AC lint (gợi ý; người/agent xác nhận) ----------
const VAGUE = [
  "nhanh", "nhanh chóng", "chậm", "bình thường", "thân thiện", "dễ dùng", "dễ sử dụng", "trực quan", "hợp lý",
  "phù hợp", "ổn định", "mượt", "tốt", "đẹp", "kịp thời", "ngay lập tức", "nhiều", "một số", "các loại",
  "đầy đủ", "chính xác", "hiệu quả", "an toàn", "bảo mật", "v.v", "etc", "...", "…", "hoạt động",
];
const NUMBERISH = /\d|"[^"]+"|“[^”]+”|'[^']+'|`[^`]+`|\b[A-Z][A-Z0-9_]{2,}\b/;
function lint(ac) {
  const flags = [];
  const all = [ac.given, ac.when, ac.then, ...ac.gherkin].join(" ");
  if (/\[[^\]]*\]/.test(all) || /\[điền\]/i.test(all)) flags.push(["L0", "còn ô mẫu trong ngoặc vuông — AC chưa viết xong"]);
  if (/\b(rồi|sau đó|đồng thời|tiếp theo)\b/i.test(ac.when)) flags.push(["L1", "When có thể chứa hai hành động — kiểm tra một hành vi một AC"]);
  if (!ac.given && !ac.gherkin.length) flags.push(["L2", "thiếu Given"]);
  if (!ac.when && !ac.gherkin.length) flags.push(["L2", "thiếu When"]);
  if (!NUMBERISH.test(ac.given + " " + ac.when) && !ac.gherkin.length) flags.push(["L2", "Given/When không có dữ liệu cụ thể (số, giá trị, trạng thái)"]);
  if (!ac.then) flags.push(["L3", "thiếu Then"]);
  else if (!NUMBERISH.test(ac.then) && !/không (tạo|ghi|đổi|thay đổi|gửi)|trạng thái|thông báo|chặn|từ chối|lỗi/i.test(ac.then))
    flags.push(["L3", "Then chưa có kết quả quan sát được (giá trị, trạng thái, thông báo, mã lỗi)"]);
  const low = all.toLowerCase();
  const hits = VAGUE.filter((w) => new RegExp(`(^|[\\s,.;:("“])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[\\s,.;:)"”])`, "i").test(low));
  if (hits.length) flags.push(["L4", `từ có thể mơ hồ: ${hits.map((h) => `"${h}"`).join(", ")} — cần ngưỡng hoặc định nghĩa`]);
  if (/hợp lệ/i.test(all) && !/\d/.test(all)) flags.push(["L4", `"hợp lệ" chưa định nghĩa bằng khoảng/giá trị`]);
  if (!/^FR-\d+|^F-\d+/.test(ac.fr)) flags.push(["L5", "thiếu FR cha"]);
  return flags;
}

// ---------- So sánh với ma trận ----------
const rows = acs.map((ac) => {
  const o = old.get(ac.id);
  const state = !o ? "mới" : String(o.hash) === ac.hash ? "giữ" : "đổi";
  return { ...ac, state, flags: lint(ac), prev: o ? { tier: o.tier, hash: o.hash, lint: o.lint } : null };
});
const ids = new Set(acs.map((a) => a.id));
const removed = [...old.keys()].filter((id) => !ids.has(id));
const design = fs.existsSync(designPath) ? readText(designPath) : "";
const nextQ = maxQ(brd, design, fs.existsSync(matrixPath) ? readText(matrixPath) : "") + 1;

const frGroups = {};
for (const r of rows) (frGroups[r.fr || "?"] ??= []).push(r.id);

const result = {
  brd: path.relative(root, brdPath).replaceAll("\\", "/"),
  version: fm.version ?? null,
  status: fm.status ?? null,
  total: rows.length,
  counts: { new: rows.filter((r) => r.state === "mới").length, changed: rows.filter((r) => r.state === "đổi").length, same: rows.filter((r) => r.state === "giữ").length, removed: removed.length },
  next_q: `Q-${String(nextQ).padStart(2, "0")}`,
  matrix: matrix ? path.relative(root, matrixPath).replaceAll("\\", "/") : null,
  acs: rows,
  removed,
  fr_groups: frGroups,
};

if (args.json) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

const out = [];
const baseline = result.status ? /baseline|approved|đã duyệt/i.test(result.status) : Number(result.version) >= 1;
out.push(`BRD ${result.brd} · version ${result.version ?? "?"} · status ${result.status ?? "?"}${baseline ? "" : "  ⚠ BRD chưa Baseline: AC chưa được duyệt"}`);
out.push(`${result.total} AC · mới ${result.counts.new} · đổi ${result.counts.changed} · giữ ${result.counts.same} · bỏ ${result.counts.removed} · Q tiếp theo: ${result.next_q}${matrix ? "" : " · chưa có ma trận (chạy lần đầu)"}`);
out.push(`Nhóm theo FR: ${Object.entries(frGroups).map(([fr, l]) => `${fr}(${l.join(",")})`).join(" ")}`);
const todo = rows.filter((r) => args.all || r.state !== "giữ");
out.push("", todo.length ? "== AC cần xử lý ==" : "== Không có AC mới hoặc đổi ==");
for (const r of todo) {
  out.push(`${r.id} [${r.state}] hash: "${r.hash}" ${r.fr}${r.br && r.br !== "—" ? " " + r.br : ""}${r.scenario ? " | " + r.scenario : ""}${r.prev ? ` (tier cũ ${r.prev.tier ?? "?"})` : ""}`);
  if (r.given) out.push(`  G: ${r.given}`);
  if (r.when) out.push(`  W: ${r.when}`);
  if (r.then) out.push(`  T: ${r.then}`);
  for (const g of r.gherkin) out.push(`  | ${g}`);
  for (const [code, msg] of r.flags) out.push(`  ⚑ ${code} ${msg}`);
}
const same = rows.filter((r) => r.state === "giữ" && !args.all);
if (same.length) out.push("", `== Giữ nguyên, không cần đọc lại == ${same.map((r) => r.id).join(", ")}`);
if (removed.length) out.push("", `== Đã bỏ khỏi BRD (gỡ TC liên quan sau khi người duyệt xác nhận) == ${removed.join(", ")}`);
out.push("", "Cờ ⚑ chỉ là gợi ý của máy; agent đọc AC và quyết định theo references/ac-lint.md.");
console.log(out.join("\n"));
