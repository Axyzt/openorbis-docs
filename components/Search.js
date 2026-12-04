'use client';
import { Search as SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { findSymbols, loadSymbols, symbolUrl } from './symbols';

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function find(docs, symbols, query, lang) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const pages = [];
  for (const d of docs || []) {
    const title = norm(`${d.t} ${d.s}`);
    const body = norm(d.x);
    if (!terms.every((w) => title.includes(w) || body.includes(w))) continue;
    const score = terms.reduce((a, w) => a + (title.includes(w) ? 10 : 1), 0) + (d.s ? 0 : 1);
    pages.push({ key: d.u, url: `/${lang}${d.u}`, title: d.s ? `${d.t} : ${d.s}` : d.t, sub: d.x.slice(0, 120), score });
  }
  pages.sort((a, b) => b.score - a.score);
  const api = terms.length === 1 ? findSymbols(symbols, query, 20).map((s) => ({ key: `${s[1]}/${s[0]}`, url: symbolUrl(lang, s), title: s[0], sub: `${s[1]}  ${s[4] ? `-l${s[4]}` : ''}  ${s[3]}`, code: true, exact: s[0].toLowerCase() === terms[0] || s[3] === query.trim() })) : [];
  return [...api.filter((a) => a.exact), ...pages.slice(0, 8), ...api.filter((a) => !a.exact)];
}

export default function Search({ lang, t }) {
  const router = useRouter();
  const dialog = useRef(null);
  const list = useRef(null);
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => find(index?.docs, index?.symbols, q, lang), [index, q, lang]);

  const open = () => {
    if (!dialog.current.open) dialog.current.showModal();
    if (!index) {
      setFailed(false);
      Promise.all([fetch(`/search/${lang}.json`).then((r) => r.json()), loadSymbols()])
        .then(([docs, symbols]) => setIndex({ docs, symbols }))
        .catch(() => setFailed(true));
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) {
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
    if (r.url.includes('?') && location.pathname === r.url.split('?')[0]) location.assign(r.url);
    else router.push(r.url);
  };

  return (
    <>
      <button type="button" className="searchbtn" onClick={open}><SearchIcon aria-hidden="true" /><span>{t.search}</span><kbd>Ctrl K</kbd></button>
      <dialog ref={dialog} className="search" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <input
          autoFocus type="search" value={q} placeholder={t.searchHint} aria-label={t.search}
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
        {failed && <p>{t.indexError}</p>}
        {!failed && q && index && !results.length && <p>{t.noResult}</p>}
      </dialog>
    </>
  );
}
