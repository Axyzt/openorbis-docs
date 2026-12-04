// Régénère data/*.json à partir d'un clone du toolchain.
// Usage : npm run sync -- /chemin/vers/OpenOrbis-PS4-Toolchain
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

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
  let comment = [], buf = '', depth = 0, inBlock = false, externDepth = 0;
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
        if (name) types.push({ name, kind: /\benum\b/.test(stmt.split('{')[0]) ? 'enum' : 'struct', code: stmt, doc });
      } else if (/^typedef\b/.test(stmt)) {
        const m = stmt.match(/\(\s*\*\s*(\w+)\s*\)/) || stmt.match(/([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*;/);
        if (m) types.push({ name: m[1], kind: 'typedef', code: stmt, doc });
      } else if (!stmt.includes('{') && !/^extern\s/.test(stmt)) {
        const m = stmt.replace(/\/\/.*$/gm, '').match(/^[\w\s\*:<>]+?[\s\*]([A-Za-z_]\w*)\s*\(([\s\S]*)\)[^()]*;/);
        if (m) {
          const sig = stmt.replace(/\/\/.*$/gm, '').replace(/\s+/g, ' ').trim();
          // « void nom(); » = symbole connu dont le prototype n'a pas été reversé
          const known = !(/^void\s+\w+\s*\(\s*\)\s*;/.test(sig));
          functions.push({ name: m[1], sig, doc, known });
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
fs.writeFileSync(path.join(out, 'api.json'), JSON.stringify(headers));

const read = (p) => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r/g, '');
const errors = [...read('include/orbis/_types/errors.h').matchAll(/^#define\s+(ORBIS_\w+)\s+(0x[0-9A-Fa-f]+|-?\d+)/gm)]
  .map((m) => ({ name: m[1], code: m[2] }));
const sysSrc = read('include/orbis/_types/sysmodule.h');
const sysmodules = [...sysSrc.matchAll(/^\s*(ORBIS_SYSMODULE_\w+)\s*=\s*(0x[0-9A-Fa-f]+)\s*,?\s*(?:\/\/\s*(.*))?$/gm)]
  .map((m) => ({ name: m[1], id: m[2], lib: (m[3] || '').trim() }));

let commit = 'inconnu', date = '';
try {
  commit = execSync('git log -1 --format=%h', { cwd: root }).toString().trim();
  date = execSync('git log -1 --format=%cs', { cwd: root }).toString().trim();
} catch {}

fs.writeFileSync(path.join(out, 'errors.json'), JSON.stringify(errors));
fs.writeFileSync(path.join(out, 'sysmodules.json'), JSON.stringify(sysmodules));
fs.writeFileSync(path.join(out, 'changelog.md'), read('CHANGELOG.md'));
const stats = {
  commit, date,
  headers: headers.length,
  functions: headers.reduce((a, h) => a + h.functions.length, 0),
  known: headers.reduce((a, h) => a + h.functions.filter((f) => f.known).length, 0),
  types: headers.reduce((a, h) => a + h.types.length, 0),
  macros: headers.reduce((a, h) => a + h.macros.length, 0),
  errors: errors.length, sysmodules: sysmodules.length,
};
fs.writeFileSync(path.join(out, 'stats.json'), JSON.stringify(stats, null, 2));
console.log(stats);
