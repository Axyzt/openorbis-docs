'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function find(index, query) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!index || !terms.length) return [];
  const docs = [];
  for (const d of index.docs) {
    const title = norm(`${d.t} ${d.s}`);
    const body = norm(d.x);
    if (!terms.every((t) => title.includes(t) || body.includes(t))) continue;
    const score = terms.reduce((a, t) => a + (title.includes(t) ? 10 : 1), 0) + (d.s ? 0 : 1);
    docs.push({ key: d.u, url: d.u, title: d.s ? `${d.t} : ${d.s}` : d.t, sub: d.x.slice(0, 110), score });
  }
  docs.sort((a, b) => b.score - a.score);
  const api = [];
  if (terms.length === 1 && terms[0].length > 2) {
    const q = terms[0];
    for (const h of index.api) {
      for (const n of h.n) {
        const l = n.toLowerCase();
        if (l.includes(q)) api.push({ key: `${h.u}/${n}`, url: `/api-reference/${h.u}/?q=${encodeURIComponent(n)}`, title: n, sub: h.f, code: true, score: l === q ? 3 : l.startsWith(q) ? 2 : 1 });
      }
    }
    api.sort((a, b) => b.score - a.score || a.title.length - b.title.length);
  }
  const exact = api.filter((a) => a.score === 3);
  return [...exact, ...docs.slice(0, 8), ...api.filter((a) => a.score < 3).slice(0, 20)];
}

export default function Search() {
  const router = useRouter();
  const dialog = useRef(null);
  const list = useRef(null);
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => find(index, q), [index, q]);

  const open = () => {
    if (!dialog.current.open) dialog.current.showModal();
    if (!index) {
      setFailed(false);
      fetch('/search-index.json').then((r) => r.json()).then(setIndex).catch(() => setFailed(true));
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !/INPUT|TEXTAREA/.test(e.target.tagName))) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  useEffect(() => { list.current?.children[active]?.scrollIntoView({ block: 'nearest' }); }, [active]);

  const go = (r) => {
    dialog.current.close();
    // rechargement complet si la page cible lit ?q= alors qu'elle est déjà ouverte
    if (r.code && location.pathname === r.url.split('?')[0]) location.assign(r.url);
    else router.push(r.url);
  };

  return (
    <>
      <button type="button" className="searchbtn" onClick={open}><span>Chercher une page ou une fonction</span><kbd>Ctrl K</kbd></button>
      <dialog ref={dialog} className="search glass" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <input
          autoFocus type="search" value={q} placeholder="manette, scePadOpen, param.sfo…" aria-label="Rechercher"
          onChange={(e) => { setQ(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(active + 1, results.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
            if (e.key === 'Enter' && results[active]) go(results[active]);
          }}
        />
        <ul ref={list}>
          {results.map((r, i) => (
            <li key={r.key}>
              <button type="button" className={i === active ? 'on' : ''} onClick={() => go(r)}>
                {r.code ? <code>{r.title}</code> : <b>{r.title}</b>}<small>{r.sub}</small>
              </button>
            </li>
          ))}
        </ul>
        {failed && <p>L’index n’a pas pu être chargé. Ferme puis rouvre la recherche.</p>}
        {!failed && q && index && !results.length && <p>Aucun résultat. Essaie un mot plus court ou un nom de fonction.</p>}
      </dialog>
    </>
  );
}
