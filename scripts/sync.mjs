// Régénère data/*.json à partir d'un clone du toolchain.
// Usage : npm run sync -- <dépôt cloné avec tout l'historique> [dossier lib/ d'une release]
// Le dossier lib/ sert à savoir quel stub (-lSce…) exporte chaque symbole.
import fs from 'node:fs';
import path from 'node:path';
import { execSync, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';

const root = process.argv[2];
if (!root || !fs.existsSync(path.join(root, 'include/orbis'))) {
  console.error('Usage : npm run sync -- <chemin du dépôt OpenOrbis-PS4-Toolchain>');
  process.exit(1);
}
const incDir = path.join(root, 'include/orbis');
const out = path.resolve('data');
fs.mkdirSync(out, { recursive: true });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.h') ? [path.join(d, e.name)] : []);

const NOISE = /^(empty comment|document functions later|needs reversing.*|the below functions are currently not reversed)\.?$/i;

function parseHeader(src) {
  const functions = [], types = [], macros = [];
  let comment = [], buf = '', start = 0, depth = 0, inBlock = false, externDepth = 0;
  const lines = src.replace(/\r/g, '').split('\n');
  const flushComment = () => {
    const c = comment.map((s) => s.trim()).filter((s) => s && !NOISE.test(s) && !/^[-=*\/]+$/.test(s)).join(' ');
    comment = [];
    return c;
  };
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (inBlock) {
      const end = line.indexOf('*/');
      const part = end >= 0 ? line.slice(0, end) : line;
      if (!buf) comment.push(part.replace(/^\s*\*+/, ''));
      if (end < 0) continue;
      inBlock = false;
      line = line.slice(end + 2);
    }
    const trimmed = line.trim();
    if (!buf) {
      if (trimmed.startsWith('//')) { comment.push(trimmed.replace(/^\/+/, '')); continue; }
      if (trimmed.startsWith('/*')) {
        const end = trimmed.indexOf('*/', 2);
        if (end < 0) { inBlock = true; comment.push(trimmed.slice(2)); }
        else comment.push(trimmed.slice(2, end));
        continue;
      }
      if (!trimmed) { comment = []; continue; }
      if (trimmed.startsWith('#')) {
        let full = trimmed;
        while (full.endsWith('\\') && i + 1 < lines.length) full = full.slice(0, -1) + ' ' + lines[++i].trim();
        const m = full.match(/^#\s*define\s+([A-Za-z_]\w*(?:\([^)]*\))?)\s+(.+)$/);
        if (m) {
          const value = m[2].replace(/\/\/.*$|\/\*.*?\*\//g, '').trim();
          if (value) macros.push({ name: m[1], value });
        }
        comment = [];
        continue;
      }
      if (/^extern\s+"C"/.test(trimmed)) { if (trimmed.includes('{')) externDepth++; continue; }
      if (trimmed === '{' && /extern\s+"C"/.test(lines[i - 1] || '')) { externDepth++; continue; }
      if (trimmed === '}' && externDepth > 0) { externDepth--; continue; }
    }
    const code = line.replace(/\/\/.*$/, '');
    if (!buf) start = i + 1;
    buf += (buf ? '\n' : '') + line.replace(/\s+$/, '');
    for (const ch of code) { if (ch === '{') depth++; else if (ch === '}') depth--; }
    if (depth <= 0 && /;\s*(\/\*.*\*\/)?\s*$/.test(code)) {
      const stmt = buf.trim();
      const doc = flushComment();
      buf = ''; depth = 0;
      if (/^(typedef\s+)?(struct|enum|union|class)\b[^;(]*\{/s.test(stmt)) {
        const tail = stmt.match(/\}\s*([A-Za-z_]\w*)[^}]*;\s*(\/\/.*)?$/s);
        const head = stmt.match(/^(?:typedef\s+)?(?:struct|enum|union|class)\s+([A-Za-z_]\w*)/);
        const name = (tail && tail[1]) || (head && head[1]);
        if (name) types.push({ name, kind: /\benum\b/.test(stmt.split('{')[0]) ? 'enum' : 'struct', code: stmt, doc, line: start });
      } else if (/^typedef\b/.test(stmt)) {
        const m = stmt.match(/\(\s*\*\s*(\w+)\s*\)/) || stmt.match(/([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*;/);
        if (m) types.push({ name: m[1], kind: 'typedef', code: stmt, doc, line: start });
      } else if (!stmt.includes('{') && !/^extern\s/.test(stmt)) {
        const m = stmt.replace(/\/\/.*$/gm, '').match(/^[\w\s\*:<>]+?[\s\*]([A-Za-z_]\w*)\s*\(([\s\S]*)\)[^()]*;/);
        if (m) {
          const sig = stmt.replace(/\/\/.*$/gm, '').replace(/\s+/g, ' ').trim();
          // « void nom(); » = symbole connu dont le prototype n'a pas été reversé
          const known = !(/^void\s+\w+\s*\(\s*\)\s*;/.test(sig));
          functions.push({ name: m[1], sig, doc, known, line: start });
        }
      }
    }
  }
  return { functions, types, macros };
}

const headers = walk(incDir).sort().map((file) => {
  const rel = path.relative(incDir, file).split(path.sep).join('/');
  const slug = rel.replace(/\.h$/, '').replace(/^_types\//, 'types-').replace(/[^\w-]/g, '-');
  return { file: rel, slug, ...parseHeader(fs.readFileSync(file, 'utf8')) };
});

const read = (p) => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r/g, '');
const errors = [...read('include/orbis/_types/errors.h').matchAll(/^#define\s+(ORBIS_\w+)\s+(0x[0-9A-Fa-f]+|-?\d+)/gm)]
  .map((m) => ({ name: m[1], code: m[2] }));
const sysSrc = read('include/orbis/_types/sysmodule.h');
const sysmodules = [...sysSrc.matchAll(/^\s*(ORBIS_SYSMODULE_\w+)\s*=\s*(0x[0-9A-Fa-f]+)\s*,?\s*(?:\/\/\s*(.*))?$/gm)]
  .map((m) => ({ name: m[1], id: m[2], lib: (m[3] || '').trim() }));


// ---- NID (même algorithme que create-fself) ----
const SUFFIX = Buffer.from('518D64A635DED8C1E6B039B1C3E55230', 'hex');
const nid = (n) => Buffer.from(crypto.createHash('sha1').update(Buffer.concat([Buffer.from(n), SUFFIX])).digest().subarray(0, 8))
  .reverse().toString('base64').slice(0, -1).replace(/\//g, '-');

// ---- Stubs : quel -l exporte quel symbole ----
const libDir = process.argv[3];
const exportsBy = new Map();
if (libDir) {
  for (const f of fs.readdirSync(libDir).filter((f) => /^lib.*\.so$/.test(f)).sort()) {
    const txt = execFileSync('nm', ['-D', '--defined-only', path.join(libDir, f)], { maxBuffer: 1 << 27 }).toString();
    for (const line of txt.split('\n')) {
      const name = line.trim().split(/\s+/)[2];
      if (!name) continue;
      if (!exportsBy.has(name)) exportsBy.set(name, []);
      exportsBy.get(name).push(f.slice(3, -3));
    }
  }
}

// ---- Usages dans samples/ ----
const SRC = /\.(c|cpp|h|hpp)$/;
const walkSrc = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (['glm', 'x64'].includes(e.name) ? [] : walkSrc(path.join(d, e.name))) : SRC.test(e.name) ? [path.join(d, e.name)] : []);
const uses = new Map();
for (const file of walkSrc(path.join(root, 'samples')).sort()) {
  const lines = fs.readFileSync(file, 'utf8').replace(/\r/g, '').split('\n');
  const rel = path.relative(root, file).split(path.sep).join('/');
  lines.forEach((l, i) => {
    for (const m of l.replace(/\/\/.*$/, '').matchAll(/\b(sce[A-Z]\w*)\s*\(/g)) {
      if (!uses.has(m[1])) uses.set(m[1], []);
      uses.get(m[1]).push({ file: rel, line: i + 1, from: Math.max(1, i - 2), code: lines.slice(Math.max(0, i - 3), i + 4).join('\n') });
    }
  });
}

// ---- Historique Git ----
const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { cwd: root, maxBuffer: 1 << 29 }).toString();
const log = git('log', '--no-renames', '--numstat', '--diff-merges=first-parent', '--format=%x01%H%x02%h%x02%cs%x02%an%x02%P%x02%s%x02%b%x02');
const commits = log.split('\x01').slice(1).map((chunk) => {
  const [full, hash, date, author, parents, subject, body, stat] = chunk.split('\x02');
  const files = stat.trim().split('\n').filter(Boolean).map((l) => {
    const [add, del, file] = l.split('\t');
    return { file, add: add === '-' ? null : +add, del: del === '-' ? null : +del };
  });
  return { full, hash, date, author, merge: parents.trim().includes(' '), subject, body: body.trim().replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '…'), files };
});

const apiNames = new Set(headers.flatMap((h) => h.functions.map((f) => f.name)));
const touched = new Map(); // fonction -> commits qui ont ajouté ou retiré une ligne la citant
const patches = {};
const WATCH = /^(include\/orbis\/|samples\/(?!_common\/glm)|src\/|link\.x$|docs\/MD\/|scripts\/)/;
for (const c of commits) {
  if (c.merge) continue;
  const wanted = c.files.filter((f) => f.add !== null && WATCH.test(f.file) && !/\.(vcxproj|sln|filters)/.test(f.file)).map((f) => f.file);
  if (!wanted.length) continue;
  const diff = git('show', '--no-renames', '--format=', '--unified=2', c.full, '--', ...wanted.slice(0, 400));
  let budget = 700;
  const kept = [];
  for (const part of diff.split(/^diff --git /m).slice(1)) {
    const lines = part.split('\n');
    const file = lines[0].split(' b/')[1];
    const at = lines.findIndex((l) => l.startsWith('@@'));
    if (at < 0) continue;
    const hunk = lines.slice(at).filter((l) => !l.startsWith('\\'));
    if (file.startsWith('include/orbis/')) {
      const minus = new Set(), plus = new Set();
      for (const l of hunk) {
        if (l[0] !== '+' && l[0] !== '-') continue;
        for (const m of l.matchAll(/\b([A-Za-z_]\w{3,})\s*\(/g)) if (apiNames.has(m[1])) (l[0] === '+' ? plus : minus).add(m[1]);
      }
      for (const n of new Set([...plus, ...minus])) {
        if (!touched.has(n)) touched.set(n, new Set());
        touched.get(n).add(c.hash);
      }
    }
    if (budget > 0) {
      const take = hunk.slice(0, Math.min(budget, 250)).map((l) => l.replace(/\r$/, '').slice(0, 300));
      kept.push({ file, lines: take, cut: hunk.length - take.length });
      budget -= take.length;
    }
  }
  patches[c.hash] = kept;
}

for (const h of headers) {
  const seen = new Set();
  h.functions = h.functions.filter((f) => !seen.has(f.name) && seen.add(f.name));
  for (const f of h.functions) {
    f.nid = nid(f.name);
    f.libs = exportsBy.get(f.name) || [];
  }
}
const extra = {};
for (const h of headers) for (const f of h.functions) {
  const u = uses.get(f.name), t = touched.get(f.name);
  if (u || t) extra[f.name] = { uses: u || [], commits: [...(t || [])] };
}

const head = commits[0];
const stats = {
  commit: head.hash, date: head.date,
  headers: headers.length,
  functions: headers.reduce((a, h) => a + h.functions.length, 0),
  known: headers.reduce((a, h) => a + h.functions.filter((f) => f.known).length, 0),
  types: headers.reduce((a, h) => a + h.types.length, 0),
  macros: headers.reduce((a, h) => a + h.macros.length, 0),
  errors: errors.length, sysmodules: sysmodules.length,
  commits: commits.length, withLibs: Boolean(libDir),
};
const write = (n, v) => fs.writeFileSync(path.join(out, n), typeof v === 'string' ? v : JSON.stringify(v));
write('api.json', headers);
write('errors.json', errors);
write('sysmodules.json', sysmodules);
write('changelog.md', read('CHANGELOG.md'));
write('commits.json', commits);
write('patches.json', patches);
write('xref.json', extra);
write('stats.json', stats);
console.log(stats);
