// Exports en Markdown et JSONL, pensés pour être lus par un assistant IA (ou hors ligne).
import fs from 'node:fs';
import path from 'node:path';
import { json, calls, doc, parseSig, mentions, REPO } from '../lib/data.js';
import { nav, pages } from '../lib/nav.js';
import { LANGS } from '../lib/i18n.js';

const W = {
  fr: { header: 'Header', link: 'Édition de liens', sig: 'Signature', params: 'Paramètres', ret: 'Retour', usage: 'Utilisation dans les exemples', commits: 'Commits ayant modifié la déclaration', guides: 'Guides', nodesc: 'Aucune description rédigée : seule la déclaration du header est connue.', comment: 'Commentaire du header', known: 'Fonctions avec prototype', unknown: 'Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus)', types: 'Types', macros: 'Constantes', nolib: 'aucun stub', unnamed: 'non nommé', errors: 'Codes d’erreur', sys: 'Identifiants sysmodule', history: 'Historique des commits', guidesPart: 'Guides', apiPart: 'Référence des appels', title: 'OpenOrbis PS4 Toolchain : documentation complète',
    how: `Documentation non officielle. Règles de lecture pour un assistant IA :
- les déclarations viennent des headers du toolchain, reconstitués par rétro-ingénierie ; elles peuvent être fausses ou incomplètes ;
- un symbole « sans prototype » a un nom et un NID connus, mais ses paramètres et son retour sont INCONNUS : ne pas les inventer ;
- les descriptions rédigées existent seulement pour une partie des appels et s'appuient sur les headers et les exemples ;
- le code de ce document n'a pas été testé sur console.` },
  en: { header: 'Header', link: 'Link flag', sig: 'Signature', params: 'Parameters', ret: 'Return value', usage: 'Usage in the samples', commits: 'Commits that changed the declaration', guides: 'Guides', nodesc: 'No written description: only the header declaration is known.', comment: 'Header comment', known: 'Functions with a prototype', unknown: 'Symbols without a prototype (declared void name(); parameters and return type unknown)', types: 'Types', macros: 'Constants', nolib: 'no stub', unnamed: 'unnamed', errors: 'Error codes', sys: 'Sysmodule ids', history: 'Commit history', guidesPart: 'Guides', apiPart: 'Call reference', title: 'OpenOrbis PS4 Toolchain: complete documentation',
    how: `Unofficial documentation. Reading rules for an AI assistant:
- declarations come from the toolchain headers, which are reverse engineered; they can be wrong or incomplete;
- a symbol "without a prototype" has a known name and NID, but its parameters and return type are UNKNOWN: do not invent them;
- written descriptions exist for only some calls and rely on the headers and samples;
- code in this document has not been tested on a console.` },
};

const out = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const fence = (code, lang = 'c') => `\`\`\`${lang}\n${code.replace(/\s+$/, '')}\n\`\`\`\n`;
const cell = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

function callBlock(h, f, l, level) {
  const w = W[l];
  const note = calls()[f.name];
  const x = json('xref')[f.name] || { uses: [], commits: [] };
  const { ret, params } = parseSig(f.sig, f.name);
  const hd = '#'.repeat(level);
  let s = `${hd} ${f.name}\n\n${note ? note[l] : w.nodesc}\n\n`;
  s += `- ${w.header}: \`orbis/${h.file}\` (line ${f.line})\n- ${w.link}: ${f.libs.length ? f.libs.map((n) => `\`-l${n}\``).join(', ') : w.nolib}\n- NID: \`${f.nid}\`\n\n`;
  s += fence(f.sig);
  if (f.doc) s += `\n${w.comment}: ${f.doc}\n`;
  if (params.length) {
    s += `\n**${w.params}**\n\n`;
    params.forEach((p, i) => { s += `${i + 1}. \`${p.name || note?.params[i]?.name || w.unnamed}\` (\`${p.type}\`)${note?.params[i] ? `: ${note.params[i][l]}` : ''}\n`; });
  }
  s += `\n**${w.ret}**: \`${ret || 'void'}\`${note?.ret ? ` : ${note.ret[l]}` : ''}\n`;
  if (x.uses.length) {
    s += `\n**${w.usage}**\n\n`;
    for (const u of x.uses.slice(0, 2)) s += `\`${u.file}:${u.line}\`\n\n${fence(u.code, 'cpp')}\n`;
    if (x.uses.length > 2) s += `+ ${x.uses.slice(2).map((u) => `\`${u.file}:${u.line}\``).join(', ')}\n`;
  }
  if (x.commits.length) s += `\n**${w.commits}**: ${x.commits.join(', ')}\n`;
  const g = mentions(l).get(f.name);
  if (g) s += `\n**${w.guides}**: ${g.join(', ')}\n`;
  return `${s}\n`;
}

function headerDoc(h, l, level = 1) {
  const w = W[l];
  const hd = (n) => '#'.repeat(level + n);
  let s = `${hd(0)} orbis/${h.file}\n\n${fence(`#include <orbis/${h.file}>`)}\n`;
  const known = h.functions.filter((f) => f.known);
  const unknown = h.functions.filter((f) => !f.known);
  if (h.types.length) {
    s += `${hd(1)} ${w.types} (${h.file})\n\n`;
    s += fence(h.types.map((t) => `${t.doc ? `/* ${t.doc.replace(/\*\//g, '')} */\n` : ''}${t.code}`).join('\n\n'));
    s += '\n';
  }
  if (h.macros.length) s += `${hd(1)} ${w.macros} (${h.file})\n\n${fence(h.macros.map((m) => `#define ${m.name} ${m.value}`).join('\n'))}\n`;
  if (known.length) s += `${hd(1)} ${w.known} (${h.file})\n\n${known.map((f) => callBlock(h, f, l, level + 2)).join('')}`;
  if (unknown.length) s += `${hd(1)} ${w.unknown} (${h.file})\n\n${fence(unknown.map((f) => `${f.name}  ${f.nid}  ${f.libs[0] ? `-l${f.libs[0]}` : '-'}`).join('\n'), 'text')}\n`;
  return s;
}

const localLinks = (md, lang) => md
  .replace(/\]\(\/docs\/([\w-]+)\/\)/g, `](/ai/${lang}/docs/$1.md)`)
  .replace(/\]\(\/api\/([\w-]+)\/\)/g, `](/ai/${lang === 'fr' ? 'fr' : 'en'}/api/$1.md)`)
  .replace(/\]\(\/api\/\)/g, '](/llms.txt)')
  .replace(/\]\(\/(errors|sysmodules)\/\)/g, `](/ai/${lang === 'fr' ? 'fr' : 'en'}/$1.md)`)
  .replace(/\]\(\/nid\/\)/g, `](/${lang}/nid/)`);

const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n`;

export function aiExports() {
  fs.rmSync('public/ai', { recursive: true, force: true });
  const api = json('api');
  const stats = json('stats');
  const commits = json('commits');

  for (const lang of LANGS) {
    for (const p of pages(lang)) out(`public/ai/${lang}/docs/${p.slug}.md`, `# ${p.title}\n\n${localLinks(doc(lang, p.slug).source, lang)}`);
  }

  const official = json('upstream');
  for (const d of official) out(`public/ai/official/${d.slug}.md`, `<!-- ${d.url} -->\n\n${d.body.replace(/\]\(\//g, `](https://github.com/OpenOrbis/${d.group === 'tools' ? d.repo : 'OpenOrbis-PS4-Toolchain'}/blob/master/`)}\n`);

  for (const l of ['fr', 'en']) {
    const w = W[l];
    for (const h of api) out(`public/ai/${l}/api/${h.slug}.md`, headerDoc(h, l));
    const errors = `# ${w.errors}\n\n${table(['Name', 'Value'], json('errors').map((e) => [e.name, e.code]))}`;
    const sys = `# ${w.sys}\n\n${table(['Name', 'Id', 'Library'], json('sysmodules').map((m) => [m.name, m.id, m.lib]))}`;
    const history = `# ${w.history}\n\n${commits.map((c) => `- \`${c.hash}\` ${c.date} ${c.author}: ${c.subject}${c.merge ? '' : `\n  - ${c.files.slice(0, 12).map((f) => f.file).join(', ')}${c.files.length > 12 ? `, … (${c.files.length})` : ''}`}`).join('\n')}\n`;
    out(`public/ai/${l}/errors.md`, errors);
    out(`public/ai/${l}/sysmodules.md`, sys);
    out(`public/ai/${l}/history.md`, history);

    // Un seul fichier : guides, appels, erreurs, sysmodules, historique.
    const demote = (md) => { let code = false; return md.split('\n').map((line) => { if (line.startsWith('```')) code = !code; return !code && /^#+ /.test(line) ? `##${line}` : line; }).join('\n'); };
    let all = `# ${w.title}\n\nSource: ${REPO} @ ${stats.commit} (${stats.date}). ${stats.headers} headers, ${stats.functions} functions, ${stats.known} with a prototype, ${stats.commits} commits.\n\n${w.how}\n\n`;
    all += `## ${w.guidesPart}\n\n`;
    for (const g of nav(l)) for (const p of g.items) all += `### ${p.title} {#${p.slug}}\n\n${demote(doc(l, p.slug).source).replace(/\]\(\/docs\/([\w-]+)\/\)/g, '](#$1)').replace(/\[([^\]]+)\]\(\/[^)]*\)/g, '$1')}\n\n`;
    all += `## Official OpenOrbis documentation (verbatim)\n\n${official.map((d) => `### ${d.title} (${d.url})\n\n${demote(demote(d.body))}\n`).join('\n')}\n`;
    all += `## ${w.apiPart}\n\n${api.map((h) => headerDoc(h, l, 3)).join('')}`;
    all += `${demote(errors)}\n${demote(sys)}\n${demote(history)}`;
    out(`public/ai/${l === 'fr' ? 'OPENORBIS-COMPLET.fr.md' : 'OPENORBIS-COMPLETE.en.md'}`, all);
    if (l === 'en') out('public/llms-full.txt', all);
  }

  const lines = [];
  const en = calls();
  for (const h of api) for (const f of h.functions) {
    const note = en[f.name];
    const x = json('xref')[f.name];
    const sig = f.known ? parseSig(f.sig, f.name) : null;
    lines.push(JSON.stringify({
      name: f.name, header: `orbis/${h.file}`, line: f.line, nid: f.nid, libs: f.libs, prototype_known: f.known,
      ...(sig && { signature: f.sig, returns: sig.ret, params: sig.params.map((p, i) => ({ name: p.name || note?.params[i]?.name || null, type: p.type, ...(note?.params[i] && { en: note.params[i].en, fr: note.params[i].fr }) })) }),
      ...(note && { description: { en: note.en, fr: note.fr }, return_notes: note.ret }),
      ...(x?.uses.length && { sample_uses: x.uses.map((u) => `${u.file}:${u.line}`) }),
      ...(x?.commits.length && { commits: x.commits }),
    }));
  }
  out('public/ai/calls.jsonl', `${lines.join('\n')}\n`);

  let llms = `# OpenOrbis PS4 Toolchain documentation\n\n> Unofficial documentation of the OpenOrbis PS4 homebrew toolchain (commit ${stats.commit}). Declarations are reverse engineered. Never invent parameters for symbols without a prototype.\n\n## Whole documentation\n\n- [English, one file](/ai/OPENORBIS-COMPLETE.en.md) (large: prefer the per-topic files below)\n- [Français, un seul fichier](/ai/OPENORBIS-COMPLET.fr.md)\n- [Every function as JSON Lines](/ai/calls.jsonl): name, header, NID, library, signature, parameters, sample uses, commits\n\n## Guides\n\n`;
  llms += pages('en').map((p) => `- [${p.title}](/ai/en/docs/${p.slug}.md)`).join('\n');
  llms += `\n\n## Official OpenOrbis documentation\n\n${official.map((d) => `- [${d.title} (${d.repo})](/ai/official/${d.slug}.md)`).join('\n')}`;
  llms += `\n\n## Headers\n\n${api.map((h) => `- [orbis/${h.file}](/ai/en/api/${h.slug}.md): ${h.functions.length} functions, ${h.functions.filter((f) => f.known).length} with prototype, ${h.types.length} types`).join('\n')}\n\n## Other\n\n- [Error codes](/ai/en/errors.md)\n- [Sysmodule ids](/ai/en/sysmodules.md)\n- [Commit history](/ai/en/history.md)\n`;
  out('public/llms.txt', llms);
}
