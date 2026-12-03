import {mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
const Z = (e) => { throw e; };
const Q = (x) => (isFinite(x) ? x : Z('#NUM!'));
const N = (v) => {
  if (typeof v == 'number') return v;
  if (v == null) return 0;
  if (typeof v == 'boolean') return v ? 1 : 0;
  let s = v.trim(), p = s.endsWith('%');
  if (p) s = s.slice(0, -1).trim();
  if (!/^\d+$/.test(s)) Z('#VALUE!');
  return p ? +s / 100 : +s;
};
const T = (v) => (typeof v == 'string' ? v : v == null ? '' : typeof v == 'boolean' ? (v ? 'TRUE' : 'FALSE') : v == 0 ? '0' : String(+v.toPrecision(15)));
const O = (v) => (typeof v == 'boolean' ? v : v == null ? false : typeof v == 'number' ? v != 0 : v.toUpperCase() == 'TRUE' ? true : v.toUpperCase() == 'FALSE' ? false : Z('#VALUE!'));
const K = (v) => (typeof v == 'number' ? 0 : typeof v == 'string' ? 1 : 2);
const cmp = (a, b) => {
  if (a == null || b == null) {
    if (a == null && b == null) return 0;
    if (a == null) a = typeof b == 'number' ? 0 : typeof b == 'string' ? '' : false;
    else b = typeof a == 'number' ? 0 : typeof a == 'string' ? '' : false;
  }
  const x = K(a), y = K(b);
  if (x != y) return x < y ? -1 : 1;
  if (x == 1) { a = a.toLowerCase(); b = b.toLowerCase(); } else { a = Number(a); b = Number(b); }
  return a < b ? -1 : a > b ? 1 : 0;
};
const B = (op, fa, fb) => {
  const a = fa();
  let b, be;
  try { b = fb(); } catch (e) { be = e; }
  if (op == '&') { const s = T(a); if (be) throw be; return s + T(b); }
  if (op == '=') { if (be) throw be; return cmp(a, b) == 0; }
  if (op == '<>') { if (be) throw be; return cmp(a, b) != 0; }
  if (op == '<') { if (be) throw be; return cmp(a, b) < 0; }
  if (op == '>') { if (be) throw be; return cmp(a, b) > 0; }
  if (op == '<=') { if (be) throw be; return cmp(a, b) <= 0; }
  if (op == '>=') { if (be) throw be; return cmp(a, b) >= 0; }
  const x = N(a);
  if (be) throw be;
  const y = N(b);
  if (op == '+') return Q(x + y);
  if (op == '-') return Q(x - y);
  if (op == '*') return Q(x * y);
  if (op == '/') return y == 0 ? Z('#DIV/0!') : Q(x / y);
  if (x == 0 && y == 0) Z('#NUM!');
  if (x == 0 && y < 0) Z('#DIV/0!');
  const p = Math.pow(x, y);
  return isNaN(p) ? Z('#NUM!') : Q(p);
};
const U = (v) => { const x = N(v); return x == 0 ? 0 : -x; };
const P = (v) => N(v) / 100;
const nm = (c, r) => String.fromCharCode(64 + c) + r;
const G = (s) => {
  const [a, b] = s.split(':');
  const f = (t) => [t.charCodeAt(0) - 64, +t.slice(1)];
  const [c1, r1] = f(a);
  if (!b) return [c1, r1, c1, r1];
  const [c2, r2] = f(b);
  return [c1, r1, c2, r2];
};
const ER = {};
const list = (g, strict) => {
  const out = [];
  for (let r = g[1]; r <= g[3]; r++) for (let c = g[0]; c <= g[2]; c++) {
    if (strict) out.push(v(nm(c, r)));
    else { try { out.push(v(nm(c, r))); } catch { out.push(ER); } }
  }
  return out;
};
const look = (val, xs, t) => {
  let f = -1;
  for (let k = 0; k < xs.length; k++) {
    const x = xs[k];
    if (x == null || x === ER || typeof x != typeof val) continue;
    const o = cmp(x, val);
    if (t == 0) { if (o == 0) return k; }
    else if (t == 1 ? o <= 0 : o >= 0) f = k;
    else break;
  }
  return f;
};
const nums = (a) => {
  const out = [];
  for (const t of a) {
    const x = t();
    if (Array.isArray(x)) { for (const val of list(x, 1)) if (typeof val == 'number') out.push(val); }
    else out.push(N(x));
  }
  return out;
};
const side = (a, l) => {
  const t = T(a[0]());
  const n = a.length > 1 ? Math.trunc(N(a[1]())) : 1;
  if (n < 0) Z('#VALUE!');
  return l ? t.slice(0, n) : n == 0 ? '' : t.slice(-n);
};
const part = (a, k) => {
  const n = Math.floor(N(a[0]()));
  if (n < 61 || n > 2958465) Z('#NUM!');
  const d = new Date((n - 25569) * 864e5);
  return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()][k];
};
const FT = {
  SUM: (a) => { const xs = nums(a); let s = 0; for (const x of xs) s += x; return Q(s); },
  AVERAGE: (a) => { const xs = nums(a); if (!xs.length) Z('#DIV/0!'); let s = 0; for (const x of xs) s += x; return Q(s / xs.length); },
  MIN: (a) => { const xs = nums(a); let m = xs.length ? xs[0] : 0; for (const x of xs) if (x < m) m = x; return m; },
  MAX: (a) => { const xs = nums(a); let m = xs.length ? xs[0] : 0; for (const x of xs) if (x > m) m = x; return m; },
  COUNT: (a) => {
    let n = 0;
    for (const t of a) {
      let x;
      try { x = t(); } catch { continue; }
      if (Array.isArray(x)) { for (const val of list(x, 0)) if (typeof val == 'number') n++; }
      else if (typeof x == 'number' || typeof x == 'boolean') n++;
      else if (typeof x == 'string') { try { N(x); n++; } catch {} }
    }
    return n;
  },
  IF: (a) => (O(a[0]()) ? a[1]() : a.length > 2 ? a[2]() : false),
  VLOOKUP: (a) => {
    const val = a[0]();
    if (val == null) Z('#N/A');
    const q = a[1]();
    if (!Array.isArray(q)) Z('#VALUE!');
    const col = Math.trunc(N(a[2]()));
    const ap = a.length > 3 ? O(a[3]()) : true;
    if (col < 1) Z('#VALUE!');
    if (col > q[2] - q[0] + 1) Z('#REF!');
    const k = look(val, list([q[0], q[1], q[0], q[3]], 0), ap ? 1 : 0);
    if (k < 0) Z('#N/A');
    return v(nm(q[0] + col - 1, q[1] + k));
  },
  INDEX: (a) => {
    const q = a[0]();
    if (!Array.isArray(q)) Z('#VALUE!');
    const row = Math.trunc(N(a[1]()));
    const col = a.length > 2 ? Math.trunc(N(a[2]())) : 1;
    if (row < 1 || col < 1) Z('#VALUE!');
    if (row > q[3] - q[1] + 1 || col > q[2] - q[0] + 1) Z('#REF!');
    return v(nm(q[0] + col - 1, q[1] + row - 1));
  },
  MATCH: (a) => {
    const val = a[0]();
    if (val == null) Z('#N/A');
    const q = a[1]();
    if (!Array.isArray(q)) Z('#VALUE!');
    const t = a.length > 2 ? Math.sign(Math.trunc(N(a[2]()))) : 1;
    const k = look(val, list(q, 0), t);
    return k < 0 ? Z('#N/A') : k + 1;
  },
  CONCAT: (a) => {
    let s = '';
    for (const t of a) {
      const x = t();
      if (Array.isArray(x)) for (const val of list(x, 1)) s += T(val);
      else s += T(x);
    }
    return s;
  },
  LEFT: (a) => side(a, 1),
  RIGHT: (a) => side(a, 0),
  LEN: (a) => T(a[0]()).length,
  DATE: (a) => {
    const y = Math.trunc(N(a[0]())), m = Math.trunc(N(a[1]())), d = Math.trunc(N(a[2]()));
    if (y < 1900 || y > 9999) Z('#NUM!');
    const s = Date.UTC(y, m - 1, d) / 864e5 + 25569;
    if (s < 61 || s > 2958465) Z('#NUM!');
    return s;
  },
  YEAR: (a) => part(a, 0),
  MONTH: (a) => part(a, 1),
  DAY: (a) => part(a, 2),
};
const F = (n, a) => {
  const f = FT[n];
  if (!f) Z('#NAME?');
  return f(a);
};
const RE = /\s*(\d+(?:\.\d+)?)|\s*("(?:[^"]|"")*")|\s*(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|\s*([A-Za-z_][A-Za-z0-9_.]*)|\s*(<>|<=|>=|[-+*/^&=<>%(),])/y;
let ts, ti;
const prim = () => {
  const t = ts[ti++];
  if (t == null) return {s: '0'};
  const c = t[0];
  if (c == 'n') return {s: t.slice(1)};
  if (c == 's') return {s: t.slice(1)};
  if (c == 'r') {
    const r = t.slice(1);
    return {s: r.includes(':') ? `Z('#VALUE!')` : `v('${r}')`, g: r};
  }
  if (c == 'w') {
    const w = t.slice(1);
    if (ts[ti] == '(') {
      ti++;
      const args = [];
      if (ts[ti] != ')') {
        args.push(arg(w, 0));
        while (ts[ti] == ',') { ti++; args.push(arg(w, args.length)); }
      }
      ti++;
      return {s: `F('${w}',[${args.join(',')}])`};
    }
    if (w == 'TRUE') return {s: 'true'};
    if (w == 'FALSE') return {s: 'false'};
    return {s: `Z('#NAME?')`};
  }
  if (t == '(') { const e = cmpE(); ti++; return e; }
  return {s: '0'};
};
const REFARG = {SUM: 1, AVERAGE: 1, MIN: 1, MAX: 1, COUNT: 1, CONCAT: 1};
const arg = (w, i) => {
  const r = cmpE();
  if ((w == 'VLOOKUP' && i == 1) || (w == 'INDEX' && i == 0) || (w == 'MATCH' && i == 1)) return r.g ? `()=>G('${r.g}')` : `()=>null`;
  return `()=>${REFARG[w] && r.g ? `G('${r.g}')` : r.s}`;
};
const un = () => {
  if (ts[ti] == '-') { ti++; return {s: `U(${un().s})`}; }
  return prim();
};
const pct = () => {
  let a = un();
  while (ts[ti] == '%') { ti++; a = {s: `P(${a.s})`}; }
  return a;
};
const lvl = (next, ops) => () => {
  let a = next();
  while (ops.includes(ts[ti])) { const o = ts[ti++]; a = {s: `B('${o}',()=>${a.s},()=>${next().s})`}; }
  return a;
};
const pow = lvl(pct, ['^']);
const mul = lvl(pow, ['*', '/']);
const add = lvl(mul, ['+', '-']);
const cat = lvl(add, ['&']);
const cmpE = lvl(cat, ['=', '<>', '<', '>', '<=', '>=']);
const emit = (src) => {
  ts = [];
  RE.lastIndex = 0;
  while (RE.lastIndex < src.length) {
    const m = RE.exec(src);
    if (!m) break;
    if (m[1]) ts.push('n' + m[1]);
    else if (m[2]) ts.push('s' + JSON.stringify(m[2].slice(1, -1).replaceAll('""', '"')));
    else if (m[3]) ts.push('r' + m[3].replaceAll('$', ''));
    else if (m[4]) ts.push('w' + m[4].toUpperCase());
    else ts.push(m[5]);
  }
  ti = 0;
  return cmpE().s;
};
let C, A, D, Y;
const cache = new Map();
const run = (src) => {
  let f = cache.get(src);
  if (!f) { f = new Function('v,G,F,B,U,P,Z', 'return ' + emit(src)); cache.set(src, f); }
  return f(v, G, F, B, U, P, Z);
};
const K0 = (c) => (c[0] == "'" ? c.slice(1) : c == 'TRUE' ? true : c == 'FALSE' ? false : /^-?\d+(\.\d+)?$/.test(c) ? +c : c);
const v = (r) => {
  if (Y.has(r)) throw '#CIRC!';
  const a = A.get(r);
  if (a) { if (a.e) throw a.e; return a.v; }
  const c = C.get(r);
  if (c == null) return null;
  if (c[0] != '=') return K0(c);
  if (D.has(r)) throw '#CIRC!';
  D.add(r);
  try {
    const x = run(c.slice(1));
    const val = x == null ? 0 : x;
    A.set(r, {v: val});
    return val;
  } catch (e) {
    const code = typeof e == 'string' ? e : '#VALUE!';
    A.set(r, {e: code});
    throw code;
  } finally { D.delete(r); }
};
const mark = () => {
  Y = new Set();
  const dep = new Map();
  for (const [r, c] of C) if (c[0] == '=') dep.set(r, []);
  const RE2 = /\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?/g;
  for (const [r, c] of C) {
    if (!dep.has(r)) continue;
    const ds = new Set();
    for (const m of c.matchAll(RE2)) {
      const g = G(m[0].replaceAll('$', ''));
      for (let rr = g[1]; rr <= g[3]; rr++) for (let cc = g[0]; cc <= g[2]; cc++) {
        const t = nm(cc, rr);
        if (dep.has(t)) ds.add(t);
      }
    }
    dep.set(r, [...ds]);
  }
  for (const r of dep.keys()) {
    const seen = new Set(), stack = [...dep.get(r)];
    while (stack.length) {
      const x = stack.pop();
      if (x == r) { Y.add(r); break; }
      if (!seen.has(x)) { seen.add(x); stack.push(...dep.get(x)); }
    }
  }
};
const fmt = (x) => (typeof x == 'string' ? JSON.stringify(x) : typeof x == 'boolean' ? (x ? 'TRUE' : 'FALSE') : x == null ? '0' : String(x));
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const W = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const id of readdirSync(I).sort()) {
  const lines = readFileSync(join(I, id, 'workbook.txt'), 'utf8').split('\n');
  C = new Map(); A = new Map(); D = new Set();
  const forms = [];
  for (const l of lines) {
    if (!l) continue;
    const t = l.indexOf('\t');
    const ref = l.slice(0, t);
    C.set(ref, l.slice(t + 1));
    if (l[t + 1] == '=') forms.push(ref);
  }
  mark();
  let out = '';
  for (const r of forms) {
    let s;
    try { s = fmt(v(r)); } catch (e) { s = typeof e == 'string' ? e : '#VALUE!'; }
    out += r + '\t' + s + '\n';
  }
  mkdirSync(join(W, id), {recursive: true});
  writeFileSync(join(W, id, 'values.txt'), out);
}
