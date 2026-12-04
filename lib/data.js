import fs from 'node:fs';
import path from 'node:path';
import { loadCalls } from './calls.js';

export const REPO = 'https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain';
const read = (p) => fs.readFileSync(path.join(process.cwd(), p), 'utf8');
const memo = new Map();
const once = (key, make) => (memo.has(key) ? memo.get(key) : memo.set(key, make()).get(key));

export const json = (name) => once(name, () => JSON.parse(read(`data/${name}.json`)));
export const changelog = () => read('data/changelog.md');
export const calls = () => once('calls', () => loadCalls());

export function doc(lang, slug) {
  const own = `content/${lang}/${slug}.md`;
  if (fs.existsSync(own)) return { source: read(own), fallback: false };
  return { source: read(`content/en/${slug}.md`), fallback: true };
}

// Pour chaque nom : le header de référence (prototype connu de préférence, LibcInternal en dernier).
export const functionIndex = () => once('fnIndex', () => {
  const map = new Map();
  const rank = (h, f) => (f.known ? 0 : 2) + (/LibcInternal|WebKit/.test(h.file) ? 1 : 0);
  for (const h of json('api')) for (const f of h.functions) {
    const cur = map.get(f.name);
    if (!cur || rank(h, f) < cur.rank) map.set(f.name, { header: h, fn: f, rank: rank(h, f) });
  }
  return map;
});

export const fnUrl = (lang, name) => {
  const e = functionIndex().get(name);
  if (!e) return null;
  return e.fn.known ? `/${lang}/api/${e.header.slug}/${name}/` : `/${lang}/api/${e.header.slug}/?q=${name}`;
};

export const typeIndex = () => once('typeIndex', () => {
  const map = new Map();
  for (const h of json('api')) for (const t of h.types) if (!map.has(t.name)) map.set(t.name, h.slug);
  return map;
});

export const commitMap = () => once('commitMap', () => new Map(json('commits').map((c) => [c.hash, c])));

export const commitsFor = (paths, limit = Infinity) => {
  const out = [];
  for (const c of json('commits')) {
    if (!c.merge && c.files.some((f) => paths.some((p) => f.file.startsWith(p)))) out.push(c);
    if (out.length >= limit) break;
  }
  return out;
};

export const fnsChangedBy = () => once('changed', () => {
  const map = new Map();
  for (const [name, x] of Object.entries(json('xref'))) for (const h of x.commits) {
    if (!map.has(h)) map.set(h, []);
    map.get(h).push(name);
  }
  return map;
});

// Guides (par langue) qui citent chaque fonction.
export const mentions = (lang) => once(`mentions-${lang}`, () => {
  const map = new Map();
  for (const file of fs.readdirSync(path.join(process.cwd(), 'content/en'))) {
    const slug = file.slice(0, -3);
    for (const name of new Set(doc(lang, slug).source.match(/\bsce[A-Z]\w*/g) || [])) {
      if (!map.has(name)) map.set(name, []);
      map.get(name).push(slug);
    }
  }
  return map;
});

// « int32_t f(int a, void *(*cb)(void *), const char *) » vers retour et paramètres.
export function parseSig(sig, name) {
  const open = sig.indexOf(`${name}`) + name.length;
  const start = sig.indexOf('(', open);
  const ret = sig.slice(0, sig.indexOf(name)).trim();
  const inner = sig.slice(start + 1, sig.lastIndexOf(')'));
  const parts = [''];
  let depth = 0;
  for (const ch of inner) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && !depth) parts.push('');
    else parts[parts.length - 1] += ch;
  }
  const params = parts.map((p) => p.trim()).filter((p) => p && p !== 'void').map((p) => {
    const cb = p.match(/\(\s*\*\s*(\w+)\s*\)/);
    if (cb) return { type: p.replace(cb[1], ''), name: cb[1] };
    const m = p.match(/^(.*?[\s*])(\w+)(\[\w*\])?$/);
    if (!m || /^(int|char|long|short|void|unsigned|signed|const|float|double|u?int\d+_t|size_t|bool)$/.test(m[2])) return { type: p, name: '' };
    return { type: m[1].trim() + (m[3] || ''), name: m[2] };
  });
  return { ret, params };
}
