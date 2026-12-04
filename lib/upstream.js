// Documentation d'origine : liste, résolution des liens et rendu.
import path from 'node:path';
import { json } from './data.js';
import { renderMarkdown } from './md.js';

export const GROUPS = [
  ['docs', ['Dossier docs/', 'docs/ folder', 'Carpeta docs/', 'Map docs/']],
  ['wiki', ['Wiki', 'Wiki', 'Wiki', 'Wiki']],
  ['tools', ['Outils (dépôts séparés)', 'Tools (separate repositories)', 'Herramientas (repositorios aparte)', 'Tools (aparte repo’s)']],
  ['samples', ['Exemples', 'Samples', 'Ejemplos', 'Voorbeelden']],
  ['project', ['Projet', 'Project', 'Proyecto', 'Project']],
];
export const upstream = () => json('upstream');

const BASE = 'https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain';

// Liens du document d'origine : vers la page reprise ici si elle existe, sinon vers GitHub.
function resolve(d, href) {
  if (/^(https?:|mailto:|#)/i.test(href)) {
    const same = upstream().find((x) => x.url === href);
    return same ? `/official/${same.slug}/` : href;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return '#';
  let target;
  try { target = decodeURI(href.split('#')[0]); } catch { target = href.split('#')[0]; }
  if (d.group === 'wiki') {
    const page = upstream().find((x) => x.group === 'wiki' && x.path === `${target}.md`);
    return page ? `/official/${page.slug}/` : `${BASE}/wiki/${href}`;
  }
  if (d.group === 'tools') return `https://github.com/OpenOrbis/${d.repo}/blob/master/${href}`;
  const full = path.posix.normalize(target.startsWith('/') ? target.slice(1) : path.posix.join(path.posix.dirname(d.path), target));
  const page = upstream().find((x) => x.repo === d.repo && (x.path === full || x.path === `${full.replace(/\/$/, '')}/README.md`));
  return page ? `/official/${page.slug}/` : `${BASE}/blob/master/${encodeURI(full)}`;
}

// Les badges sont ignorés ; les captures sont chargées depuis leur emplacement d'origine.
function imageUrl(d, href) {
  if (/shields\.io|badge\.svg/i.test(href)) return '';
  if (/^https:\/\//i.test(href)) return href;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || d.group === 'wiki') return '';
  const dir = d.group === 'tools' ? '.' : path.posix.dirname(d.path);
  return `https://raw.githubusercontent.com/OpenOrbis/${d.repo}/master/${encodeURI(path.posix.join(dir, href))}`;
}

// Un lien qui n'entourait qu'un badge devient vide : on le retire.
export function renderUpstream(d, lang, fnUrl) {
  const out = renderMarkdown(d.body, lang, fnUrl, (href) => resolve(d, href), (href) => imageUrl(d, href));
  return { ...out, html: out.html.replace(/<a [^>]*>\s*<\/a>/g, '').replace(/<p>\s*<\/p>/g, '') };
}
