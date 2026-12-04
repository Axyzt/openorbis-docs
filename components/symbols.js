'use client';
// Index des symboles, partagé entre la recherche et l'accueil : [nom, header, connu, nid, lib]
let pending;
export const loadSymbols = () => {
  pending ||= fetch('/search/symbols.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  pending.catch(() => { pending = null; });
  return pending;
};

export const symbolUrl = (lang, [name, header, known]) => (known ? `/${lang}/api/${header}/${name}/` : `/${lang}/api/${header}/?q=${encodeURIComponent(name)}`);

export function findSymbols(list, query, limit) {
  const raw = query.trim();
  const q = raw.toLowerCase();
  if (!list || q.length < 3) return [];
  const hits = [];
  for (const s of list) {
    const n = s[0].toLowerCase();
    const score = s[3] === raw ? 5 : n === q ? 4 : n.startsWith(q) ? 2 : n.includes(q) ? 1 : 0;
    if (score) hits.push([score + (s[2] ? 0.5 : 0), s]);
  }
  hits.sort((a, b) => b[0] - a[0] || a[1][0].length - b[1][0].length);
  return hits.slice(0, limit).map((h) => h[1]);
}
