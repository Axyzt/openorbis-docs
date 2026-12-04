import fs from 'node:fs';
import { pages } from '../lib/nav.js';
import { slugify } from '../lib/md.js';
import { doc, json, functionIndex } from '../lib/data.js';
import { LANGS } from '../lib/i18n.js';

export function searchIndex() {
  fs.mkdirSync('public/search', { recursive: true });
  for (const lang of LANGS) {
    const docs = [];
    for (const p of pages(lang)) {
      let section = '', anchor = '', buf = [], fence = false;
      const push = () => {
        docs.push({ t: p.title, s: section, u: `/docs/${p.slug}/${anchor}`, x: `${section ? '' : `${p.summary} `}${buf.join(' ')}`.replace(/[`*|#>\[\]]/g, ' ').replace(/\(\/[^)]*\)|\(https?:[^)]*\)/g, '').replace(/\s+/g, ' ').trim() });
        buf = [];
      };
      for (const line of doc(lang, p.slug).source.split('\n')) {
        if (line.startsWith('```')) { fence = !fence; continue; }
        if (!fence && line.startsWith('## ')) { push(); section = line.slice(3).replace(/`/g, ''); anchor = `#${slugify(section)}`; }
        else buf.push(line);
      }
      push();
    }
    for (const d of json('upstream')) docs.push({ t: d.title, s: d.repo, u: `/official/${d.slug}/`, x: d.body.replace(/^#+\s/gm, '').replace(/[`*|>\[\]]/g, ' ').replace(/\(https?:[^)]*\)|<[^>]+>/g, '').replace(/\s+/g, ' ').trim() });
    fs.writeFileSync(`public/search/${lang}.json`, JSON.stringify(docs));
  }
  const symbols = [...functionIndex()].map(([name, { header, fn }]) => [name, header.slug, fn.known ? 1 : 0, fn.nid, fn.libs[0] || '']);
  // types et constantes : pas de NID ni de bibliothèque
  const seen = new Set(symbols.map((s) => s[0]));
  for (const h of json('api')) for (const x of [...h.types, ...h.macros]) if (!seen.has(x.name)) { seen.add(x.name); symbols.push([x.name, h.slug, 0, '', '']); }
  fs.writeFileSync('public/search/symbols.json', JSON.stringify(symbols));
  fs.writeFileSync('public/search/commits.json', JSON.stringify(json('commits').map((c) => ({ hash: c.hash, date: c.date, author: c.author, merge: c.merge, subject: c.subject, paths: c.files.slice(0, 40).map((f) => f.file).join(' ') }))));
}
