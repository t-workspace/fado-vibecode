// generate-testcase — shared helpers. No dependencies (Node >= 18).
// - loadYaml(): dùng gói `yaml` / `js-yaml` của dự án nếu có, nếu không thì dùng bộ đọc YAML rút gọn bên dưới.
// - Bộ đọc rút gọn hỗ trợ đúng tập con dùng trong test-matrix.yaml: map/list dạng khối (thụt 2 dấu cách),
//   flow map {a: 1}, flow list [a, b], chuỗi "..." / '...', số, true/false/null, comment #.
//   Không hỗ trợ: chuỗi nhiều dòng (| >), anchor (& *), tab. Gặp thì báo lỗi kèm số dòng.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";

// ---------- CLI ----------
export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        if (out[key] === undefined) out[key] = next;
        else out[key] = [].concat(out[key], next);
        i++;
      } else out[key] = true;
    } else out._.push(a);
  }
  return out;
}

export function fail(msg, code = 2) {
  console.error(msg);
  process.exit(code);
}

export function readText(p) {
  return fs.readFileSync(p, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

export function shortHash(s) {
  return crypto.createHash("sha256").update(s, "utf8").digest("hex").slice(0, 12);
}

export function fileHash(p) {
  return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
}

export function toList(v) {
  if (v === undefined || v === null || v === "") return [];
  return Array.isArray(v) ? v : [v];
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

// ---------- YAML ----------
export async function loadYaml(file, projectRoot = process.cwd()) {
  const text = readText(file);
  try {
    const req = createRequire(path.join(projectRoot, "package.json"));
    try {
      const y = req("yaml");
      return y.parse(text);
    } catch {
      const jy = req("js-yaml");
      return jy.load(text);
    }
  } catch {
    return parseYaml(text, file);
  }
}

function stripComment(line) {
  let q = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === "\\" && q === '"') i++;
      else if (c === q) q = null;
    } else if (c === '"' || c === "'") {
      // chỉ coi là chuỗi khi dấu nháy mở đầu một giá trị
      const prev = line[i - 1];
      if (i === 0 || /[\s:\[{,-]/.test(prev)) q = c;
    } else if (c === "#" && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i);
    }
  }
  return line;
}

export function parseYaml(text, file = "<yaml>") {
  const lines = [];
  text.split("\n").forEach((raw, idx) => {
    if (/^\s*\t/.test(raw)) throw new Error(`${file}:${idx + 1}: không dùng tab để thụt dòng`);
    const s = stripComment(raw).replace(/\s+$/, "");
    if (!s.trim() || s.trim() === "---") return;
    const indent = s.length - s.trimStart().length;
    lines.push({ indent, content: s.trim(), no: idx + 1 });
  });
  let i = 0;
  const err = (ln, m) => new Error(`${file}:${ln.no}: ${m} → "${ln.content}"`);
  const isSeq = (c) => c === "-" || c.startsWith("- ");
  const KEY = /^("(?:[^"\\]|\\.)*"|'[^']*'|[A-Za-z0-9_.\-/@]+)\s*:(?:\s+|$)/;

  function block() {
    const ln = lines[i];
    return isSeq(ln.content) ? seq(ln.indent) : map(ln.indent);
  }
  function map(indent) {
    const obj = {};
    while (i < lines.length && lines[i].indent === indent && !isSeq(lines[i].content)) {
      const ln = lines[i];
      const m = ln.content.match(KEY);
      if (!m) throw err(ln, "không đọc được khoá (key: value)");
      let key = m[1];
      if (/^["']/.test(key)) key = key.slice(1, -1);
      const rest = ln.content.slice(m[0].length);
      i++;
      if (rest === "") {
        const nx = lines[i];
        if (nx && (nx.indent > indent || (nx.indent === indent && isSeq(nx.content)))) obj[key] = block();
        else obj[key] = null;
      } else obj[key] = inline(rest, ln);
    }
    if (i < lines.length && lines[i].indent > indent) throw err(lines[i], "thụt dòng không khớp");
    return obj;
  }
  function seq(indent) {
    const arr = [];
    while (i < lines.length && lines[i].indent === indent && isSeq(lines[i].content)) {
      const ln = lines[i];
      const after = ln.content === "-" ? "" : ln.content.slice(2).trimStart();
      if (after === "") {
        i++;
        arr.push(i < lines.length && lines[i].indent > indent ? block() : null);
      } else if (KEY.test(after) && !/^[\[{]/.test(after)) {
        const ni = indent + (ln.content.length - after.length);
        lines[i] = { indent: ni, content: after, no: ln.no };
        arr.push(map(ni));
      } else {
        i++;
        arr.push(inline(after, ln));
      }
    }
    return arr;
  }
  function inline(s, ln) {
    if (/^[|>][-+]?$/.test(s)) throw err(ln, "không hỗ trợ chuỗi nhiều dòng (| hoặc >), viết trên một dòng trong dấu nháy");
    if (/^[&*!]/.test(s)) throw err(ln, "không hỗ trợ anchor/alias/tag");
    const p = { s, k: 0 };
    const v = flowValue(p, false, ln);
    skipWs(p);
    if (p.k < s.length) throw err(ln, `ký tự thừa ở vị trí ${p.k + 1}`);
    return v;
  }
  function skipWs(p) {
    while (p.k < p.s.length && /\s/.test(p.s[p.k])) p.k++;
  }
  function flowValue(p, inFlow, ln) {
    skipWs(p);
    const c = p.s[p.k];
    if (c === "{") {
      p.k++;
      const o = {};
      skipWs(p);
      if (p.s[p.k] === "}") { p.k++; return o; }
      for (;;) {
        skipWs(p);
        let key;
        if (p.s[p.k] === '"' || p.s[p.k] === "'") key = String(quoted(p, ln));
        else {
          const st = p.k;
          while (p.k < p.s.length && p.s[p.k] !== ":") p.k++;
          key = p.s.slice(st, p.k).trim();
        }
        skipWs(p);
        if (p.s[p.k] !== ":") throw err(ln, `thiếu ":" sau khoá "${key}"`);
        p.k++;
        o[key] = flowValue(p, true, ln);
        skipWs(p);
        if (p.s[p.k] === ",") { p.k++; continue; }
        if (p.s[p.k] === "}") { p.k++; return o; }
        throw err(ln, "flow map thiếu dấu , hoặc }");
      }
    }
    if (c === "[") {
      p.k++;
      const a = [];
      skipWs(p);
      if (p.s[p.k] === "]") { p.k++; return a; }
      for (;;) {
        a.push(flowValue(p, true, ln));
        skipWs(p);
        if (p.s[p.k] === ",") { p.k++; continue; }
        if (p.s[p.k] === "]") { p.k++; return a; }
        throw err(ln, "flow list thiếu dấu , hoặc ]");
      }
    }
    if (c === '"' || c === "'") return quoted(p, ln);
    const st = p.k;
    if (inFlow) while (p.k < p.s.length && !",]}".includes(p.s[p.k])) p.k++;
    else p.k = p.s.length;
    return plain(p.s.slice(st, p.k).trim());
  }
  function quoted(p, ln) {
    const q = p.s[p.k++];
    let out = "";
    while (p.k < p.s.length) {
      const c = p.s[p.k++];
      if (q === '"' && c === "\\") {
        const n = p.s[p.k++];
        out += { n: "\n", t: "\t", '"': '"', "\\": "\\", "/": "/" }[n] ?? n;
      } else if (c === q) {
        if (q === "'" && p.s[p.k] === "'") { out += "'"; p.k++; }
        else return out;
      } else out += c;
    }
    throw err(ln, "chuỗi thiếu dấu nháy đóng");
  }
  function plain(s) {
    if (s === "" || s === "~" || s === "null") return null;
    if (s === "true") return true;
    if (s === "false") return false;
    if (/^-?\d+$/.test(s)) return Number(s);
    if (/^-?\d+\.\d+$/.test(s)) return Number(s);
    return s;
  }

  if (!lines.length) return null;
  const v = block();
  if (i < lines.length) throw err(lines[i], "không đọc được dòng này");
  return v;
}

// ---------- Markdown tables & BRD ----------
export function splitRow(line) {
  const s = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && s[i + 1] === "|") { cur += "|"; i++; }
    else if (s[i] === "|") { cells.push(cur.trim()); cur = ""; }
    else cur += s[i];
  }
  cells.push(cur.trim());
  return cells;
}

export function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const fm = {};
  for (const l of m[1].split("\n")) {
    const mm = l.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (mm) fm[mm[1]] = mm[2].replace(/^["']|["']$/g, "");
  }
  return fm;
}

export const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

// Đọc mọi bảng có cột Given + Then; mỗi dòng bắt đầu bằng AC-xxx là một AC.
export function extractAcs(text) {
  const lines = text.split("\n");
  const acs = new Map();
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim().startsWith("|")) continue;
    const header = splitRow(lines[i]).map((h) => h.toLowerCase());
    const sep = lines[i + 1] ?? "";
    if (!/^\s*\|?\s*:?-{2,}/.test(sep)) continue;
    const col = (re) => header.findIndex((h) => re.test(h));
    const cG = col(/^given/), cW = col(/^when/), cT = col(/^then/);
    if (cG < 0 || cT < 0) { i++; continue; }
    const cId = Math.max(0, col(/^(id|mã|ac)\b/));
    const cFr = col(/^(fr|feature|chức năng)/);
    const cSc = col(/tình huống|scenario|tiêu đề|title/);
    const cBr = col(/^br\b|business rule/);
    let j = i + 2;
    for (; j < lines.length && lines[j].trim().startsWith("|"); j++) {
      const c = splitRow(lines[j]);
      const id = (c[cId] ?? "").replace(/[`*]/g, "").trim();
      if (!/^AC-\d+/.test(id)) continue;
      acs.set(id, {
        id,
        fr: cFr >= 0 ? norm(c[cFr]) : "",
        scenario: cSc >= 0 ? norm(c[cSc]) : "",
        given: norm(c[cG]),
        when: cW >= 0 ? norm(c[cW]) : "",
        then: norm(c[cT]),
        br: cBr >= 0 ? norm(c[cBr]) : "",
        gherkin: [],
        line: j + 1,
      });
    }
    i = j - 1;
  }
  // Gherkin bổ sung: "# AC-001 — ..." rồi các bước Given/When/Then/And/But
  const fence = /```gherkin\n([\s\S]*?)```/g;
  let m;
  while ((m = fence.exec(text))) {
    let cur = null;
    for (const l of m[1].split("\n")) {
      const h = l.match(/#\s*(AC-\d+)/);
      if (h) { cur = h[1]; continue; }
      const st = l.trim();
      if (cur && /^(Given|When|Then|And|But|Cho|Khi|Thì|Và|Nhưng)\b/i.test(st)) {
        if (!acs.has(cur)) acs.set(cur, { id: cur, fr: "", scenario: "", given: "", when: "", then: "", br: "", gherkin: [], line: 0 });
        acs.get(cur).gherkin.push(norm(st));
      }
    }
  }
  for (const ac of acs.values()) {
    ac.hash = shortHash([ac.fr, ac.given, ac.when, ac.then, ac.br, ac.gherkin.join(" | ")].map(norm).join("\u241F"));
  }
  return [...acs.values()];
}

export function maxQ(...texts) {
  let max = 0;
  for (const t of texts) for (const m of String(t ?? "").matchAll(/\bQ-(\d+)\b/g)) max = Math.max(max, Number(m[1]));
  return max;
}

// ---------- Matrix helpers ----------
export const TECHS = ["EP", "BVA", "DT", "ST", "PW", "PBT", "EG", "AUTHZ", "E2E", "EVAL", "NFR"];
export const KINDS = ["happy", "boundary", "reject", "error", "invariant", "authz", "state", "nfr", "eval"];
export const LEVELS = ["unit", "integration", "e2e", "eval", "nfr"];

export const DEFAULT_CONFIG = {
  budget: { t1: { typical: 4, cap: 5 }, t2: { typical: 2, cap: 3 }, t3: { typical: 0, cap: 1 } },
  tier_thresholds: { t1: 15, t2: 8 },
  holdout: { per_t1_fr: 1 },
  mutation_threshold: 70,
  paths: { unit: "tests/unit", integration: "tests/integration", e2e: "tests/e2e", holdout: "tests/holdout", eval: "tests/evals" },
};

export function withDefaults(cfg = {}) {
  const c = structuredClone(DEFAULT_CONFIG);
  for (const [k, v] of Object.entries(cfg ?? {})) {
    if (v && typeof v === "object" && !Array.isArray(v) && c[k] && typeof c[k] === "object") c[k] = { ...c[k], ...v };
    else c[k] = v;
  }
  return c;
}

export function techList(t) {
  return toList(t).flatMap((x) => String(x).split("+")).map((x) => x.trim().toUpperCase()).filter(Boolean);
}

export function tierFrom(ac, cfg) {
  const i = Number(ac.i), l = Number(ac.l);
  if (toList(ac.critical).length) return 1;
  if (i === 5) return 1;
  if (!i || !l) return null;
  const r = i * l;
  if (r >= cfg.tier_thresholds.t1) return 1;
  if (r >= cfg.tier_thresholds.t2) return 2;
  return 3;
}

export function walk(dir, re, out = []) {
  let ents = [];
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    if (["node_modules", ".git", ".next", "dist", "coverage"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, re, out);
    else if (re.test(e.name)) out.push(p);
  }
  return out;
}

export const TEST_FILE = /\.(test|spec|holdout\.test|eval)\.(ts|tsx|js|mjs|cjs)$/;

// Đọc báo cáo JSON của Vitest (--reporter=json) hoặc Playwright (--reporter=json). Trả về [{name, status, messages}]
export function readTestReport(file) {
  const data = JSON.parse(readText(file));
  const out = [];
  const visit = (node, trail) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach((n) => visit(n, trail)); return; }
    // Vitest / Jest
    if (Array.isArray(node.assertionResults)) {
      for (const a of node.assertionResults) {
        out.push({ name: a.fullName || [...(a.ancestorTitles || []), a.title].join(" "), status: normStatus(a.status), messages: a.failureMessages || [], file: node.name });
      }
      return;
    }
    // Playwright: suites[].specs[].tests[].results[]
    if (Array.isArray(node.specs)) {
      for (const sp of node.specs) {
        for (const t of sp.tests || []) {
          const res = (t.results || []).at(-1) || {};
          out.push({
            name: [...trail, node.title, sp.title].filter(Boolean).join(" "),
            status: normStatus(res.status || t.status),
            messages: (res.errors || []).map((e) => e.message || "").concat(res.error?.message ? [res.error.message] : []),
            file: sp.file || node.file,
          });
        }
      }
    }
    for (const k of ["testResults", "suites"]) if (node[k]) visit(node[k], node.title ? [...trail, node.title] : trail);
  };
  visit(data, []);
  return out;
}

function normStatus(s) {
  s = String(s || "").toLowerCase();
  if (["passed", "pass", "expected"].includes(s)) return "passed";
  if (["failed", "fail", "unexpected", "timedout", "interrupted"].includes(s)) return "failed";
  if (["skipped", "pending", "todo", "disabled"].includes(s)) return "skipped";
  return s || "unknown";
}

export const TC_ID = /\b((?:TC-\d+-[a-z]+)|(?:E2E-\d+)|(?:EV-\d+-\d+))\b/g;

// Fail "đúng lý do" ở bước Red: assertion lệch hoặc NOT_IMPLEMENTED. Sai lý do: cú pháp, import, biến chưa khai báo, lỗi kiểu, fixture.
export function redReason(messages, level = "unit") {
  const m = messages.join("\n");
  if (/SyntaxError|Cannot find module|Failed to (load|resolve)|does not provide an export|is not defined|ReferenceError|TS\d{4}|Transform failed|Unexpected token/i.test(m))
    return { ok: false, why: "lỗi cú pháp / import / biến chưa khai báo" };
  if (/ECONNREFUSED|net::ERR_CONNECTION/i.test(m)) return { ok: false, why: "không kết nối được server / database" };
  if (/NOT_IMPLEMENTED/.test(m)) return { ok: true, why: "NOT_IMPLEMENTED" };
  if (level === "e2e" && /waiting for|locator|toBeVisible|toHaveURL|toHaveText|Timeout \d+ms exceeded/i.test(m))
    return { ok: true, why: "giao diện / luồng chưa có" };
  if (/AssertionError|expected|toBe|toEqual|toMatch|toThrow|toHaveBeenCalled|Expected:|Received:|property .* failed|Counterexample/i.test(m))
    return { ok: true, why: "assertion lệch" };
  if (/fixture|seed|ECONNREFUSED|connect|timeout/i.test(m)) return { ok: false, why: "lỗi môi trường / fixture / kết nối" };
  return { ok: false, why: "không rõ lý do — đọc thông báo lỗi" };
}
