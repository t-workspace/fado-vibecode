#!/usr/bin/env node
// pre-release-check — static checks for a Fado vibecode project (Next.js + Prisma + Fado SSO + Coolify).
// No dependencies. Usage: node precheck.mjs [projectDir] [--json]
// Exit code: 0 = no "high" failure, 1 = at least one "high" failure, 2 = not a project / script error.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const root = path.resolve(args.find((a) => !a.startsWith("--")) ?? ".");

if (!fs.existsSync(path.join(root, "package.json"))) {
  console.error(`Không thấy package.json trong ${root}. Chạy script ở gốc thư mục dự án.`);
  process.exit(2);
}

// ---------- helpers ----------
const IGNORE_DIRS = new Set([
  "node_modules", ".next", ".git", "dist", "build", "coverage", ".turbo",
  "generated", "playwright-report", "test-results", ".vercel",
]);
const CODE_EXT = /\.(ts|tsx|js|jsx|mjs|cjs)$/;

function git(...a) {
  try {
    return execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

function walk(dir, out = []) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (IGNORE_DIRS.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else out.push(f);
  }
  return out;
}

const rel = (f) => path.relative(root, f).split(path.sep).join("/");
const read = (f) => {
  try {
    return fs.readFileSync(f, "utf8");
  } catch {
    return "";
  }
};
const exists = (p) => fs.existsSync(path.join(root, p));
const lineOf = (text, idx) => text.slice(0, idx).split("\n").length;

const allFiles = walk(root);
const codeFiles = allFiles.filter((f) => CODE_EXT.test(f) && !rel(f).startsWith("docs/"));
const pkg = JSON.parse(read(path.join(root, "package.json")) || "{}");
const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };

const results = [];
function add(id, severity, title, status, details = [], fix = "") {
  results.push({ id, severity, title, status, details, fix });
}

// ---------- context ----------
const isGit = git("rev-parse", "--is-inside-work-tree") === "true";
const tracked = isGit ? (git("ls-files") ?? "").split("\n").filter(Boolean) : [];
const lastTag = isGit ? git("describe", "--tags", "--abbrev=0", "--match", "v*") : null;
const context = {
  project: pkg.name ?? path.basename(root),
  git: isGit,
  branch: isGit ? git("branch", "--show-current") : null,
  lastReleaseTag: lastTag,
  commitsSinceTag: isGit && lastTag ? Number(git("rev-list", "--count", `${lastTag}..HEAD`) ?? 0) : null,
  uncommittedFiles: isGit ? (git("status", "--porcelain") ?? "").split("\n").filter(Boolean).length : null,
  scope: lastTag ? `Thay đổi từ ${lastTag} tới HEAD` : "Toàn bộ dự án (chưa có tag phát hành v*)",
  scripts: Object.keys(pkg.scripts ?? {}),
};

// ---------- S01 .env tracked ----------
{
  const envTracked = tracked.filter((f) => /(^|\/)\.env(\.[^/]+)?$/.test(f) && !/\.env\.example$/.test(f));
  if (!isGit) add("S01", "high", "File .env không nằm trong git", "skip", ["Thư mục chưa phải kho git"]);
  else if (envTracked.length)
    add("S01", "high", "File .env không nằm trong git", "fail", envTracked,
      "git rm --cached <file>, thêm vào .gitignore, rồi ĐỔI MỌI mật khẩu/khoá trong file vì đã lộ trong lịch sử git");
  else add("S01", "high", "File .env không nằm trong git", "pass");
}

// ---------- S02 hard-coded secrets ----------
{
  const patterns = [
    [/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, "private key"],
    [/postgres(ql)?:\/\/[^\s:@/"'`]+:[^\s@"'`]{3,}@[^\s"'`]+/, "chuỗi kết nối database có mật khẩu"],
    [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
    [/\b(sk|rk)_live_[0-9a-zA-Z]{16,}/, "khoá live của dịch vụ thanh toán"],
    [/\bgh[pousr]_[0-9A-Za-z]{30,}\b/, "GitHub token"],
    [/\bglpat-[0-9A-Za-z_-]{20,}\b/, "GitLab token"],
    [/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/, "JWT"],
    [/(secret|password|passwd|api[_-]?key|access[_-]?key|client[_-]?secret|token)["']?\s*[:=]\s*["'`][^"'`\s${}]{12,}["'`]/i, "biến bí mật gán cứng"],
  ];
  const files = allFiles.filter((f) => {
    const r = rel(f);
    if (/\.env(\.[^/]+)?$/.test(r)) return false; // S01 handles env files
    if (/(^|\/)(pnpm-lock\.yaml|package-lock\.json|yarn\.lock)$/.test(r)) return false;
    return /\.(ts|tsx|js|jsx|mjs|cjs|json|ya?ml|md|sh|toml|prisma)$/.test(r) || /Dockerfile/.test(r);
  });
  const hits = [];
  for (const f of files) {
    const t = read(f);
    for (const [re, label] of patterns) {
      const m = re.exec(t);
      if (m) hits.push(`${rel(f)}:${lineOf(t, m.index)} — ${label}`);
    }
  }
  if (hits.length)
    add("S02", "high", "Không có mật khẩu, khoá, token ghi cứng trong code", "review", hits,
      "Chuyển giá trị vào .env, đọc qua lib/env.ts; nếu là khoá thật đã commit thì đổi khoá");
  else add("S02", "high", "Không có mật khẩu, khoá, token ghi cứng trong code", "pass");
}

// ---------- S03 NEXT_PUBLIC_ secrets ----------
{
  const re = /NEXT_PUBLIC_[A-Z0-9_]*(SECRET|PASSWORD|PRIVATE|TOKEN|DATABASE|SERVICE_ROLE|ACCESS_KEY|CLIENT_SECRET)[A-Z0-9_]*/g;
  const hits = new Set();
  for (const f of [...codeFiles, ...allFiles.filter((f) => /\.env(\.[^/]+)?$/.test(rel(f)))]) {
    const t = read(f);
    for (const m of t.matchAll(re)) hits.add(`${rel(f)} — ${m[0]}`);
  }
  if (hits.size)
    add("S03", "high", "Biến bí mật không có tiền tố NEXT_PUBLIC_", "fail", [...hits],
      "Bỏ tiền tố NEXT_PUBLIC_ (biến này bị đóng gói vào trình duyệt), chỉ đọc ở server");
  else add("S03", "high", "Biến bí mật không có tiền tố NEXT_PUBLIC_", "pass");
}

// ---------- S04 Supabase SDK ----------
{
  const depHits = Object.keys(deps).filter((d) => d.startsWith("@supabase/"));
  const importHits = codeFiles
    .filter((f) => /from\s+["']@supabase\//.test(read(f)) || /require\(["']@supabase\//.test(read(f)))
    .map(rel);
  if (depHits.length || importHits.length)
    add("S04", "high", "Không dùng thư viện Supabase (Production không có Supabase)", "fail",
      [...depHits.map((d) => `package.json — ${d}`), ...importHits],
      "Đăng nhập dùng Fado SSO, dữ liệu qua Prisma, tệp qua RustFS; gỡ @supabase/*");
  else add("S04", "high", "Không dùng thư viện Supabase (Production không có Supabase)", "pass");
}

// ---------- S05 files stored in DB ----------
{
  const schema = read(path.join(root, "prisma/schema.prisma"));
  const hits = [];
  for (const [i, line] of schema.split("\n").entries()) {
    if (/^\s*\w+\s+Bytes\b/.test(line)) hits.push(`prisma/schema.prisma:${i + 1} — ${line.trim()}`);
    if (/^\s*\w*(base64|image|file|avatar|photo|attachment)\w*\s+String\b/i.test(line) && /@db\.Text/.test(line))
      hits.push(`prisma/schema.prisma:${i + 1} — ${line.trim()} (nghi lưu tệp dạng chuỗi)`);
  }
  if (!schema) add("S05", "high", "Không lưu ảnh, tệp thẳng vào database", "skip", ["Không có prisma/schema.prisma"]);
  else if (hits.length)
    add("S05", "high", "Không lưu ảnh, tệp thẳng vào database", "fail", hits,
      "Lưu tệp ở RustFS (skill minio-storage-integration), database chỉ giữ object key và metadata");
  else add("S05", "high", "Không lưu ảnh, tệp thẳng vào database", "pass");
}

// ---------- S06 migrations ----------
{
  const schemaExists = exists("prisma/schema.prisma");
  const migDir = path.join(root, "prisma/migrations");
  const migs = fs.existsSync(migDir)
    ? fs.readdirSync(migDir).filter((d) => fs.existsSync(path.join(migDir, d, "migration.sql")))
    : [];
  const untracked = isGit ? (git("status", "--porcelain", "--", "prisma") ?? "").split("\n").filter(Boolean) : [];
  if (!schemaExists) add("S06", "high", "Migration Prisma đầy đủ và đã commit", "skip", ["Dự án không dùng Prisma"]);
  else if (!migs.length)
    add("S06", "high", "Migration Prisma đầy đủ và đã commit", "fail", ["prisma/migrations/ trống"],
      "Chạy pnpm db:migrate:dev --name init rồi commit prisma/migrations/; thiếu bước này Production sẽ thiếu bảng");
  else if (untracked.length)
    add("S06", "high", "Migration Prisma đầy đủ và đã commit", "fail", untracked,
      "Commit thay đổi trong prisma/ trước khi phát hành");
  else add("S06", "high", "Migration Prisma đầy đủ và đã commit", "pass", [`${migs.length} migration`]);
}

// ---------- S07 server-side authorization ----------
{
  const GUARD = /\b(requireUser|requireRole|requireAdmin|requireOwner|getCurrentUser|getSession|auth)\s*\(/;
  const PUBLIC_ROUTE = /^app\/api\/(auth|health)(\/|$)/;
  const missing = [];
  for (const f of codeFiles) {
    const r = rel(f);
    const t = read(f);
    const isRoute = /^app\/.*\/route\.(ts|js)$/.test(r) && !PUBLIC_ROUTE.test(r);
    const isAction = /^\s*["']use server["']/m.test(t);
    if ((isRoute || isAction) && !GUARD.test(t)) missing.push(`${r} (${isRoute ? "route handler" : "server action"})`);
  }
  if (missing.length)
    add("S07", "high", "Mọi API và server action kiểm tra đăng nhập, quyền ở server", "review", missing,
      "Gọi requireUser()/requireRole() ở đầu mỗi handler/action; lọc dữ liệu bằng scopeWhere(user)");
  else add("S07", "high", "Mọi API và server action kiểm tra đăng nhập, quyền ở server", "pass");
}

// ---------- S08 DB access from client ----------
{
  const hits = codeFiles
    .filter((f) => /^\s*["']use client["']/m.test(read(f)))
    .filter((f) => /from\s+["'](@\/lib\/db|@\/lib\/generated\/prisma|@prisma\/client)/.test(read(f)))
    .map(rel);
  const dbFile = ["lib/db.ts", "lib/db.js", "lib/prisma.ts"].find(exists);
  const noServerOnly = dbFile && !/import\s+["']server-only["']/.test(read(path.join(root, dbFile)));
  const details = [...hits, ...(noServerOnly ? [`${dbFile} thiếu import "server-only"`] : [])];
  if (details.length)
    add("S08", "high", "Database chỉ truy cập từ server", "fail", details,
      "Không import lib/db trong component \"use client\"; thêm import \"server-only\" vào lib/db.ts");
  else add("S08", "high", "Database chỉ truy cập từ server", "pass");
}

// ---------- S09 dangerous APIs ----------
{
  const re = /(\$queryRawUnsafe|\$executeRawUnsafe|dangerouslySetInnerHTML|\beval\s*\(|new Function\s*\()/g;
  const hits = [];
  for (const f of codeFiles) {
    const t = read(f);
    for (const m of t.matchAll(re)) hits.push(`${rel(f)}:${lineOf(t, m.index)} — ${m[1]}`);
  }
  if (hits.length)
    add("S09", "high", "Không dùng API dễ bị chèn mã (SQL raw unsafe, HTML thô, eval)", "review", hits,
      "Dùng truy vấn Prisma thường hoặc $queryRaw có tham số; không render HTML từ dữ liệu người dùng");
  else add("S09", "high", "Không dùng API dễ bị chèn mã (SQL raw unsafe, HTML thô, eval)", "pass");
}

// ---------- S10 middleware.ts ----------
{
  const mw = ["middleware.ts", "middleware.js", "src/middleware.ts"].filter(exists);
  if (mw.length)
    add("S10", "medium", "Dùng proxy.ts (Next.js 16), không dùng middleware.ts", "fail", mw,
      "Đổi tên thành proxy.ts, hàm export tên proxy (npx @next/codemod@canary middleware-to-proxy .)");
  else add("S10", "medium", "Dùng proxy.ts (Next.js 16), không dùng middleware.ts", "pass");
}

// ---------- S11 hard-coded admin emails ----------
{
  const re = /["'`][A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}["'`]/g;
  const hits = [];
  for (const f of codeFiles) {
    const r = rel(f);
    if (!/(^|\/)(lib|features|app)\//.test(r) || /seed|\.test\.|\.spec\./.test(r)) continue;
    const t = read(f);
    if (!/(admin|role|permission|owner)/i.test(t)) continue;
    for (const m of t.matchAll(re)) hits.push(`${r}:${lineOf(t, m.index)} — ${m[0]}`);
  }
  if (hits.length)
    add("S11", "medium", "Không gán cứng email admin trong code", "review", hits,
      "Danh sách admin đầu tiên đọc từ biến môi trường (ADMIN_EMAILS / INITIAL_ADMIN_EMAILS) do đội deploy đặt");
  else add("S11", "medium", "Không gán cứng email admin trong code", "pass");
}

// ---------- S12 .env.example covers used variables ----------
{
  const used = new Set();
  for (const f of codeFiles) {
    for (const m of read(f).matchAll(/process\.env\.([A-Z][A-Z0-9_]*)/g)) used.add(m[1]);
  }
  const envTs = ["lib/env.ts", "src/env.ts", "env.ts"].find(exists);
  if (envTs) for (const m of read(path.join(root, envTs)).matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*:/gm)) used.add(m[1]);
  // variables present in local .env files must also be declared (names only) in .env.example
  for (const f of allFiles.filter((f) => /(^|\/)\.env(\.local|\.development)?$/.test(rel(f)))) {
    for (const m of read(f).matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*=/gm)) used.add(m[1]);
  }
  for (const k of ["NODE_ENV", "NEXT_RUNTIME", "SKIP_ENV_VALIDATION", "CI", "PORT", "HOSTNAME", "VERCEL"]) used.delete(k);
  const example = read(path.join(root, ".env.example"));
  if (!example && used.size)
    add("S12", "medium", ".env.example liệt kê đủ biến môi trường", "fail", ["Thiếu file .env.example"],
      "Tạo .env.example chỉ có tên biến, không có giá trị thật");
  else {
    const declared = new Set([...example.matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*=/gm)].map((m) => m[1]));
    const missing = [...used].filter((k) => !declared.has(k));
    const filled = [...example.matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*["']?([^"'\n#]{8,})/gm)]
      .filter((m) => !/^(https?:\/\/(localhost|127\.0\.0\.1)|https:\/\/sso\.fadoai\.com)/.test(m[2].trim()))
      .map((m) => `${m[1]} có giá trị trong .env.example`);
    if (missing.length || filled.length)
      add("S12", "medium", ".env.example liệt kê đủ biến môi trường", missing.length ? "fail" : "review",
        [...missing.map((k) => `Thiếu ${k}`), ...filled],
        "Thêm tên biến còn thiếu; .env.example không chứa giá trị thật");
    else add("S12", "medium", ".env.example liệt kê đủ biến môi trường", "pass");
  }
}

// ---------- S13 security headers ----------
{
  const cfg = ["next.config.ts", "next.config.mjs", "next.config.js"].map((p) => read(path.join(root, p))).join("\n");
  const need = ["Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy"];
  const missing = need.filter((h) => !cfg.includes(h));
  if (missing.length)
    add("S13", "medium", "Header bảo mật trong next.config", "fail", missing.map((h) => `Thiếu ${h}`),
      "Thêm headers() theo init-project enterprise-baseline §4");
  else add("S13", "medium", "Header bảo mật trong next.config", "pass");
}

// ---------- S14 deploy readiness ----------
{
  const details = [];
  if (!["app/api/health/route.ts", "app/api/health/route.js"].some(exists)) details.push("Thiếu app/api/health/route.ts");
  if (!exists("Dockerfile")) details.push("Thiếu Dockerfile");
  const entry = read(path.join(root, "docker/entrypoint.sh"));
  if (exists("prisma/schema.prisma") && !/migrate deploy|db:migrate\b/.test(entry))
    details.push("docker/entrypoint.sh không chạy prisma migrate deploy");
  const cfg = ["next.config.ts", "next.config.mjs", "next.config.js"].map((p) => read(path.join(root, p))).join("\n");
  if (!/output\s*:\s*["']standalone["']/.test(cfg)) details.push('next.config thiếu output: "standalone"');
  if (details.length)
    add("S14", "medium", "Sẵn sàng cho deploy-coolify (health, Docker, migration tự chạy)", "fail", details,
      "Bổ sung theo init-project enterprise-baseline §3, §6");
  else add("S14", "medium", "Sẵn sàng cho deploy-coolify (health, Docker, migration tự chạy)", "pass");
}

// ---------- S15 seed safety ----------
{
  const seed = ["prisma/seed.ts", "prisma/seed.js"].find(exists);
  if (!seed) add("S15", "low", "Seed chỉ chứa dữ liệu thử", "skip", ["Không có prisma/seed"]);
  else {
    const t = read(path.join(root, seed));
    const phones = [...t.matchAll(/["'`](0|\+84)(3|5|7|8|9)\d{8}["'`]/g)].length;
    const realMail = [...t.matchAll(/["'`][A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook)\.com["'`]/g)].length;
    const details = [];
    if (phones) details.push(`${phones} số điện thoại dạng thật`);
    if (realMail) details.push(`${realMail} email cá nhân dạng thật`);
    if (details.length)
      add("S15", "low", "Seed chỉ chứa dữ liệu thử", "review", details.map((d) => `${seed} — ${d}`),
        "Dùng dữ liệu giả (example.com, số 0900000xxx); seed không chạy ở Production");
    else add("S15", "low", "Seed chỉ chứa dữ liệu thử", "pass");
  }
}

// ---------- output ----------
const order = { high: 0, medium: 1, low: 2 };
results.sort((a, b) => order[a.severity] - order[b.severity] || a.id.localeCompare(b.id));
const summary = {
  highFail: results.filter((r) => r.severity === "high" && r.status === "fail").length,
  highReview: results.filter((r) => r.severity === "high" && r.status === "review").length,
  mediumOpen: results.filter((r) => r.severity === "medium" && (r.status === "fail" || r.status === "review")).length,
  pass: results.filter((r) => r.status === "pass").length,
  skip: results.filter((r) => r.status === "skip").length,
};

if (asJson) {
  console.log(JSON.stringify({ context, summary, results }, null, 2));
} else {
  const sev = { high: "Cao", medium: "Trung bình", low: "Thấp" };
  const st = { pass: "Đạt", fail: "LỖI", review: "Cần xem", skip: "Bỏ qua" };
  console.log(`# precheck — ${context.project}`);
  console.log(`Phạm vi: ${context.scope} · nhánh: ${context.branch ?? "-"} · file chưa commit: ${context.uncommittedFiles ?? "-"}`);
  console.log(`Tổng: ${summary.highFail} lỗi Cao, ${summary.highReview} mục Cao cần xem, ${summary.mediumOpen} mục Trung bình, ${summary.pass} đạt, ${summary.skip} bỏ qua\n`);
  for (const r of results) {
    console.log(`[${r.id}] ${st[r.status]} · ${sev[r.severity]} · ${r.title}`);
    for (const d of r.details.slice(0, 15)) console.log(`    - ${d}`);
    if (r.details.length > 15) console.log(`    … và ${r.details.length - 15} mục khác`);
    if (r.fix && r.status !== "pass" && r.status !== "skip") console.log(`    → ${r.fix}`);
  }
}
process.exit(summary.highFail ? 1 : 0);
