#!/usr/bin/env node
// Coolify API helper cho skill deploy-coolify. Node >= 20, không cần cài gì.
// Mục tiêu: token, mật khẩu, chuỗi kết nối KHÔNG đi qua dòng lệnh hay transcript.
//
// Cấu hình (biến môi trường):
//   COOLIFY_URL         mặc định https://deploy.fadoai.com
//   COOLIFY_TOKEN_FILE  đường dẫn file chứa API token (khuyên dùng, nằm ngoài repo)
//   COOLIFY_TOKEN       token trực tiếp (chỉ khi không dùng được file)
//
// Lệnh:
//   ping                                   kiểm tra token: GET /api/v1/version
//   api <METHOD> <path> [--body f.json | --data '<json>'] [--raw]
//                                          gọi API, in JSON đã che giá trị nhạy cảm
//   secret <KEY> --out <env-file> [--bytes 32]
//                                          sinh chuỗi ngẫu nhiên (hex) ghi vào env-file, không in ra
//   db-url <database_uuid> --out <env-file> [--key DATABASE_URL]
//                                          lấy địa chỉ NỘI BỘ của database ghi vào env-file, không in ra
//   env-names <env-file>                   liệt kê tên biến trong env-file (không in giá trị)
//   set-env <app_uuid> --from <env-file>   đặt (ghi đè) các biến lên ứng dụng, không in giá trị
//   wait-deploy <deployment_uuid> [--timeout 1800] [--tail 40]
//                                          theo dõi tới khi xong, in trạng thái + đoạn cuối log (đã che)
//   health <https://domain> [--path /api/health]
//                                          kiểm tra trang thật trả lời
//
// Mã thoát: 0 thành công, 1 lỗi API/đầu vào, 2 bản triển khai thất bại hoặc hết giờ.

import { readFileSync, writeFileSync, existsSync, appendFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const BASE = (process.env.COOLIFY_URL || "https://deploy.fadoai.com").replace(/\/+$/, "");
const SENSITIVE = /(pass(word)?|secret|token|private_key|api_key|apikey|credential|_url$|^url$|connection|dsn)/i;
const URL_WITH_CREDS = /([a-z][a-z0-9+.-]*:\/\/)([^:@\/\s]+):([^@\/\s]+)@/gi;

function die(msg, code = 1) {
  process.stderr.write(`coolify.mjs: ${msg}\n`);
  process.exit(code);
}

function args(argv) {
  const pos = [];
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) opt[k] = true;
      else { opt[k] = next; i++; }
    } else pos.push(a);
  }
  return { pos, opt };
}

function token() {
  const f = process.env.COOLIFY_TOKEN_FILE;
  if (f) {
    if (!existsSync(f)) die(`không thấy COOLIFY_TOKEN_FILE: ${f}`);
    const t = readFileSync(f, "utf8").trim();
    if (!t) die("file token rỗng");
    return t;
  }
  if (process.env.COOLIFY_TOKEN) return process.env.COOLIFY_TOKEN.trim();
  die("chưa có token: đặt COOLIFY_TOKEN_FILE (khuyên dùng) hoặc COOLIFY_TOKEN");
}

export function redactString(s) {
  return String(s).replace(URL_WITH_CREDS, "$1$2:***@");
}

export function redact(v, key = "") {
  if (v === null || v === undefined) return v;
  if (Array.isArray(v)) return v.map((x) => redact(x, key));
  if (typeof v === "object") {
    // Biến môi trường của Coolify có dạng {key: "X", value: "..."}: che value theo tên biến.
    if (typeof v.key === "string" && "value" in v) {
      const out = {};
      for (const [k, x] of Object.entries(v)) {
        out[k] = k === "value" || k === "real_value" ? (x ? "***" : x) : redact(x, k);
      }
      return out;
    }
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = redact(x, k);
    return out;
  }
  if (typeof v === "string") {
    if (key && SENSITIVE.test(key) && v) return v.includes("://") ? redactString(v) : "***";
    return redactString(v);
  }
  return v;
}

export function normalizePath(path) {
  // Git Bash trên Windows tự đổi "/applications/x" thành "C:/Program Files/Git/applications/x".
  let p = String(path).replace(/\\/g, "/").replace(/^[A-Za-z]:\/.*?\/Git(?=\/)/i, "");
  p = p.replace(/^\/?api\/v1(?=\/)/, "");
  return p.startsWith("/") ? p : "/" + p;
}

async function call(method, path, body) {
  const url = `${BASE}/api/v1${normalizePath(path)}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token()}`,
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { status: res.status, ok: res.ok, data };
}

function print(status, data, raw) {
  process.stdout.write(`HTTP ${status}\n`);
  const shown = raw ? data : redact(data);
  process.stdout.write((typeof shown === "string" ? shown : JSON.stringify(shown, null, 2)) + "\n");
}

export function parseEnvFile(text) {
  const out = [];
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const m = t.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let val = m[2];
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
    const i = out.findIndex((e) => e.key === m[1]);
    if (i >= 0) out[i].value = val; else out.push({ key: m[1], value: val });
  }
  return out;
}

function upsertEnvLine(file, key, value) {
  const lines = existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/) : [];
  const kept = lines.filter((l) => !new RegExp(`^\\s*(export\\s+)?${key}\\s*=`).test(l) && l !== "");
  kept.push(`${key}="${value}"`);
  writeFileSync(file, kept.join("\n") + "\n", { mode: 0o600 });
}

function logLines(deployment) {
  let logs = deployment?.logs;
  if (typeof logs === "string") { try { logs = JSON.parse(logs); } catch { return logs.split("\n"); } }
  if (!Array.isArray(logs)) return [];
  return logs.filter((l) => !l.hidden).map((l) => String(l.output ?? "")).flatMap((s) => s.split("\n"));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { pos, opt } = args(rest);

  switch (cmd) {
    case "ping": {
      const r = await call("GET", "/version");
      print(r.status, r.data);
      if (!r.ok) process.exit(1);
      break;
    }
    case "api": {
      const [method, path] = pos;
      if (!method || !path) die("dùng: api <METHOD> <path> [--body f.json | --data '<json>']");
      let body;
      if (opt.body) body = JSON.parse(readFileSync(opt.body, "utf8"));
      else if (typeof opt.data === "string") body = JSON.parse(opt.data);
      const r = await call(method.toUpperCase(), path, body);
      print(r.status, r.data, opt.raw === true);
      if (!r.ok) process.exit(1);
      break;
    }
    case "secret": {
      const [key] = pos;
      if (!key || typeof opt.out !== "string") die("dùng: secret <KEY> --out <env-file> [--bytes 32]");
      const n = Number(opt.bytes || 32);
      upsertEnvLine(opt.out, key, randomBytes(n).toString("hex"));
      process.stdout.write(`đã ghi ${key} (${n * 2} ký tự hex) vào ${opt.out}\n`);
      break;
    }
    case "db-url": {
      const [uuid] = pos;
      if (!uuid || typeof opt.out !== "string") die("dùng: db-url <database_uuid> --out <env-file> [--key DATABASE_URL]");
      const r = await call("GET", `/databases/${uuid}`);
      if (!r.ok) { print(r.status, r.data); process.exit(1); }
      const url = r.data?.internal_db_url;
      if (!url) die("phản hồi không có internal_db_url — xem `api GET /databases/<uuid>` để tìm trường đúng");
      upsertEnvLine(opt.out, typeof opt.key === "string" ? opt.key : "DATABASE_URL", url);
      process.stdout.write(`đã ghi địa chỉ nội bộ ${redactString(url)} vào ${opt.out}\n`);
      break;
    }
    case "env-names": {
      const [file] = pos;
      if (!file) die("dùng: env-names <env-file>");
      for (const e of parseEnvFile(readFileSync(file, "utf8"))) {
        process.stdout.write(`${e.key}${e.value ? "" : "   (RỖNG)"}\n`);
      }
      break;
    }
    case "set-env": {
      const [uuid] = pos;
      if (!uuid || typeof opt.from !== "string") die("dùng: set-env <app_uuid> --from <env-file>");
      const entries = parseEnvFile(readFileSync(opt.from, "utf8"));
      const empty = entries.filter((e) => !e.value).map((e) => e.key);
      if (empty.length) die(`biến rỗng, chưa đặt gì: ${empty.join(", ")}`);
      const data = entries.map((e) => ({ key: e.key, value: e.value }));
      const r = await call("PATCH", `/applications/${uuid}/envs/bulk`, { data });
      if (!r.ok) {
        print(r.status, r.data);
        die("Coolify từ chối — đọc `errors` ở trên để biết đúng dạng body, rồi gọi lại bằng `api`");
      }
      process.stdout.write(`HTTP ${r.status}: đã đặt ${data.length} biến: ${data.map((d) => d.key).join(", ")}\n`);
      break;
    }
    case "wait-deploy": {
      const [uuid] = pos;
      if (!uuid) die("dùng: wait-deploy <deployment_uuid> [--timeout 1800] [--tail 40]");
      const timeout = Number(opt.timeout || 1800) * 1000;
      const tail = Number(opt.tail || 40);
      const start = Date.now();
      let last = "";
      let d;
      while (Date.now() - start < timeout) {
        const r = await call("GET", `/deployments/${uuid}`);
        if (!r.ok) { print(r.status, r.data); process.exit(1); }
        d = r.data;
        const st = String(d?.status ?? "");
        if (st !== last) {
          process.stdout.write(`[${Math.round((Date.now() - start) / 1000)}s] ${st}${d?.commit ? `  commit=${d.commit}` : ""}\n`);
          last = st;
        }
        if (/^(finished|failed|error|cancelled|cancelled-by-user)$/.test(st)) break;
        await sleep(15000);
      }
      const lines = logLines(d).map(redactString);
      process.stdout.write(`--- ${Math.min(tail, lines.length)} dòng log cuối ---\n${lines.slice(-tail).join("\n")}\n`);
      if (last !== "finished") {
        process.stdout.write(last ? `kết thúc với trạng thái: ${last}\n` : "hết giờ chờ\n");
        process.exit(2);
      }
      break;
    }
    case "health": {
      const [site] = pos;
      if (!site) die("dùng: health <https://domain> [--path /api/health]");
      const p = typeof opt.path === "string" ? opt.path : "/api/health";
      try {
        const res = await fetch(site.replace(/\/+$/, "") + p, { redirect: "manual" });
        const text = (await res.text()).slice(0, 300);
        process.stdout.write(`HTTP ${res.status} ${p}\n${text}\n`);
        if (res.status >= 400) process.exit(1);
      } catch (e) {
        die(`không mở được ${site}${p}: ${e.cause?.code || e.message}`);
      }
      break;
    }
    default:
      process.stdout.write(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 26).map((l) => l.replace(/^\/\/ ?/, "")).join("\n") + "\n");
      if (cmd && cmd !== "help") process.exit(1);
  }
}

if (/coolify\.mjs$/.test(process.argv[1] || "")) {
  main().catch((e) => die(e?.cause?.code ? `${e.message} (${e.cause.code})` : e?.message || String(e)));
}
