import fs from 'node:fs';
import { PAGES } from '../lib/nav.js';
import { slugify } from '../lib/md.js';

const docs = [];
for (const p of PAGES) {
  const src = fs.readFileSync(`content/${p.slug}.md`, 'utf8');
  let section = '', anchor = '', buf = [], fence = false;
  const push = () => {
    docs.push({ t: p.title, s: section, u: `/docs/${p.slug}/${anchor}`, x: `${section ? '' : p.summary + ' '}${buf.join(' ')}`.replace(/[`*|#>\[\]]/g, ' ').replace(/\(\/[^)]*\)|\(https?:[^)]*\)/g, '').replace(/\s+/g, ' ').trim() });
    buf = [];
  };
  for (const line of src.split('\n')) {
    if (line.startsWith('```')) { fence = !fence; continue; }
    if (!fence && line.startsWith('## ')) { push(); section = line.slice(3).replace(/`/g, ''); anchor = `#${slugify(section)}`; }
    else buf.push(line);
  }
  push();
}
const api = JSON.parse(fs.readFileSync('data/api.json', 'utf8'))
  .map((h) => ({ f: h.file, u: h.slug, n: [...new Set([...h.functions.map((x) => x.name), ...h.types.map((x) => x.name), ...h.macros.map((x) => x.name)])] }));
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/search-index.json', JSON.stringify({ docs, api }));
