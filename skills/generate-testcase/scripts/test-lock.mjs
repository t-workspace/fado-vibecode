#!/usr/bin/env node
// generate-testcase — Bước Red và khoá test.
//   red    : xác nhận mọi TC đã fail ĐÚNG LÝ DO (assertion lệch hoặc NOT_IMPLEMENTED), rồi ghi hash file test + bản ghi Red.
//   verify : (dùng ở bước Green và trong CI) file test không bị sửa / xoá, không có .skip / .only / .todo.
// Usage:
//   node test-lock.mjs red    [projectDir] --report .testrun/red.json [--report e2e.json] [--acs AC-001,AC-002]
//   node test-lock.mjs verify [projectDir]
// Khoá ghi ở docs/testing/test-lock.json (commit file này). Exit 0 = đạt; 1 = vi phạm; 2 = lỗi đầu vào.

import fs from "node:fs";
import path from "node:path";
import {
  parseArgs, fail, readText, loadYaml, toList, withDefaults, walk, fileHash, readTestReport, redReason, TEST_FILE, today,
} from "./lib.mjs";

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];
const root = path.resolve(args._[1] ?? ".");
if (!["red", "verify"].includes(cmd)) fail("Dùng: node test-lock.mjs red|verify [projectDir] ...");
const matrixPath = path.resolve(root, args.matrix ?? "docs/testing/test-matrix.yaml");
const lockPath = path.resolve(root, args.lock ?? "docs/testing/test-lock.json");
if (!fs.existsSync(matrixPath)) fail(`Không thấy ma trận: ${matrixPath}`);
const M = (await loadYaml(matrixPath, root)) ?? {};
const cfg = withDefaults(M.config);
const rel = (p) => path.relative(root, p).replaceAll("\\", "/");

const testDirs = [...new Set(Object.values(cfg.paths).filter(Boolean))].map((d) => path.resolve(root, d));
const testFiles = testDirs.flatMap((d) => walk(d, TEST_FILE)).map(rel).sort();
const lock = fs.existsSync(lockPath) ? JSON.parse(readText(lockPath)) : { version: 1, files: {}, red: {} };

const blocked = new Set(toList(M.acs).filter((a) => (a?.lint ?? "pass") === "blocked").map((a) => a.id));
const scope = args.acs ? new Set(String(args.acs).split(",").map((s) => s.trim())) : null;
const tcs = [...toList(M.tcs), ...toList(M.journeys).map((j) => ({ ...j, ac: j.acs, level: "e2e" }))]
  .filter((t) => t?.id && !toList(t.ac).some((a) => blocked.has(a)))
  .filter((t) => !scope || toList(t.ac).some((a) => scope.has(a)));

const errors = [];
const warns = [];

if (cmd === "red") {
  const reports = toList(args.report);
  if (!reports.length) fail("Cần --report <file JSON> (vitest run --reporter=json --outputFile=.testrun/red.json).");
  const results = reports.flatMap((r) => readTestReport(path.resolve(root, r)));
  const red = {};
  for (const tc of tcs) {
    const hits = results.filter((r) => new RegExp(`\\b${tc.id}\\b`).test(r.name));
    if (!hits.length) { errors.push(`${tc.id}: không thấy trong báo cáo — chưa viết mã hoặc tên test thiếu ID`); continue; }
    const passed = hits.filter((h) => h.status === "passed");
    const skipped = hits.filter((h) => h.status === "skipped");
    const failed = hits.filter((h) => h.status === "failed");
    if (passed.length) { errors.push(`${tc.id}: PASS ngay khi chưa có code — test không chứng minh được gì (kiểm lại assertion, expected có tính từ code không)`); continue; }
    if (skipped.length && !failed.length) { errors.push(`${tc.id}: bị skip — không được bỏ qua test`); continue; }
    const reasons = failed.map((f) => redReason(f.messages, tc.level));
    const bad = reasons.find((r) => !r.ok);
    if (bad) { errors.push(`${tc.id}: fail SAI lý do (${bad.why}) — sửa test/stub cho tới khi fail vì thiếu tính năng`); continue; }
    red[tc.id] = { date: today(), reason: reasons[0].why, file: failed[0].file ? rel(path.resolve(root, failed[0].file)) : null };
  }
  const known = new Set(tcs.map((t) => t.id));
  for (const r of results) {
    const ids = r.name.match(/\b(TC-\d+-[a-z]+|E2E-\d+|EV-\d+-\d+)\b/g) ?? [];
    if (!ids.length) warns.push(`test không mang ID TC: "${r.name}"`);
    for (const id of ids) if (!known.has(id) && !scope) warns.push(`${id}: có trong mã test nhưng không có trong ma trận`);
  }
  if (errors.length) {
    print("RED CHƯA ĐẠT — chưa ghi khoá");
    process.exit(1);
  }
  lock.version = 1;
  lock.updated = today();
  lock.files = Object.fromEntries(testFiles.map((f) => [f, fileHash(path.resolve(root, f))]));
  lock.red = { ...(lock.red ?? {}), ...red };
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  fs.writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n", "utf8");
  print(`RED ĐẠT — ${Object.keys(red).length} TC fail đúng lý do; đã khoá ${testFiles.length} file test vào ${rel(lockPath)}`);
  process.exit(0);
}

// verify
if (!fs.existsSync(lockPath)) fail(`Chưa có ${rel(lockPath)} — chạy bước red trước.`, 1);
for (const [f, h] of Object.entries(lock.files ?? {})) {
  const p = path.resolve(root, f);
  if (!fs.existsSync(p)) errors.push(`${f}: file test đã bị xoá`);
  else if (fileHash(p) !== h) errors.push(`${f}: file test đã bị sửa sau bước Red (chỉ sửa khi AC đổi hoặc test sai so với AC, có người duyệt, rồi chạy lại red)`);
}
for (const f of testFiles) {
  if (!(f in (lock.files ?? {}))) warns.push(`${f}: file test mới chưa qua bước Red`);
  const src = readText(path.resolve(root, f));
  const m = src.match(/\b(it|test|describe)\.(skip|only|todo|fixme)\s*\(|\bx(it|describe|test)\s*\(/g);
  if (m) errors.push(`${f}: có ${[...new Set(m)].join(", ")} — không được bỏ qua hay chọn lọc test`);
}
for (const tc of tcs) if (!lock.red?.[tc.id]) warns.push(`${tc.id}: chưa có bản ghi Red`);
print(errors.length ? "KHOÁ TEST BỊ VI PHẠM" : `KHOÁ TEST NGUYÊN VẸN — ${Object.keys(lock.files ?? {}).length} file`);
process.exit(errors.length ? 1 : 0);

function print(head) {
  const o = [head];
  if (errors.length) o.push(...errors.map((x) => `  ✖ ${x}`));
  if (warns.length) o.push(...warns.slice(0, 30).map((x) => `  ⚠ ${x}`), ...(warns.length > 30 ? [`  … và ${warns.length - 30} cảnh báo khác`] : []));
  console.log(o.join("\n"));
}
