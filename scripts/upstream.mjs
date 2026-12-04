// Reprend telle quelle la documentation écrite par OpenOrbis : data/upstream.json
// Usage : node scripts/upstream.mjs <clone du toolchain> <dossier contenant wiki/, create-fself/, create-gp4/, orbis-lib-gen/, readoelf/>
import fs from 'node:fs';
import path from 'node:path';

const [root, extra] = process.argv.slice(2);
if (!root || !extra) throw new Error('Usage : node scripts/upstream.mjs <toolchain> <dossier annexes>');

const ORG = 'https://github.com/OpenOrbis';
// stb est une bibliothèque tierce ; CHANGELOG a sa propre page.
const walk = (dir, base = '') => fs.readdirSync(path.join(dir, base), { withFileTypes: true }).flatMap((e) => {
  const rel = base ? `${base}/${e.name}` : e.name;
  if (e.isSymbolicLink() || e.name === '.git' || rel === 'include/stb') return [];
  return e.isDirectory() ? walk(dir, rel) : /\.md$/i.test(e.name) || rel === 'extra/readme.txt' ? [rel] : [];
});
const slug = (s) => s.replace(/\.(md|txt)$/i, '').replace(/C#/g, 'csharp').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const docs = [];
const add = (dir, file, { group, repo, url, id, title }) => {
  const body = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r/g, '').trim();
  if (body) docs.push({ slug: id, group, repo, path: file, title, url, body });
};

for (const file of walk(root).filter((f) => f !== 'CHANGELOG.md').sort()) {
  const name = path.basename(file).replace(/\.(md|txt)$/i, '');
  const folder = path.dirname(file);
  const group = file.startsWith('docs/MD/') ? 'docs' : file.startsWith('samples/') ? 'samples' : 'project';
  const title = name === 'README' || name === 'readme' ? (folder === '.' ? 'README' : folder.replace(/^samples\//, '')) : name;
  add(root, file, { group, repo: 'OpenOrbis-PS4-Toolchain', id: slug(file), title, url: `${ORG}/OpenOrbis-PS4-Toolchain/blob/master/${encodeURI(file).replace(/#/g, '%23')}` });
}
for (const file of walk(path.join(extra, 'wiki')).filter((f) => !f.startsWith('_')).sort()) {
  const name = file.replace(/\.md$/, '');
  add(path.join(extra, 'wiki'), file, { group: 'wiki', repo: 'wiki', id: `wiki-${slug(file)}`, title: name.replace(/---/g, ' : ').replace(/C#/g, 'C#').replace(/-/g, ' '), url: `${ORG}/OpenOrbis-PS4-Toolchain/wiki/${encodeURIComponent(name)}` });
}
for (const repo of ['create-fself', 'create-gp4', 'orbis-lib-gen', 'readoelf']) {
  add(path.join(extra, repo), 'README.md', { group: 'tools', repo, id: `tool-${repo}`, title: repo, url: `${ORG}/${repo}#readme` });
}
fs.writeFileSync('data/upstream.json', JSON.stringify(docs));
console.log(docs.length, 'documents,', docs.reduce((n, d) => n + d.body.split(/\s+/).length, 0), 'mots');
