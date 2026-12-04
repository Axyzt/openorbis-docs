'use client';
import { useEffect, useState } from 'react';
import { CommitList } from './Commits';

export default function History({ lang, t }) {
  const [all, setAll] = useState(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [count, setCount] = useState(60);
  useEffect(() => {
    setQ(new URLSearchParams(location.search).get('q') || '');
    fetch('/search/commits.json').then((r) => r.json()).then(setAll).catch(() => setFailed(true));
  }, []);
  if (failed) return <p>{t.indexError}</p>;
  if (!all) return <p aria-busy="true">…</p>;
  const query = q.trim().toLowerCase();
  const shown = query ? all.filter((c) => `${c.hash} ${c.subject} ${c.author} ${c.paths}`.toLowerCase().includes(query)) : all;
  return (
    <>
      <input className="filter" type="search" value={q} onChange={(e) => { setQ(e.target.value); setCount(60); }} placeholder={t.historyFilter} aria-label={t.historyFilter} />
      <p aria-live="polite" className="meta">{shown.length} {t.of} {all.length} {t.commits}</p>
      <CommitList lang={lang} t={t} commits={shown.slice(0, count)} />
      {shown.length > count && <button type="button" className="more" onClick={() => setCount(count + 100)}>{t.more}</button>}
    </>
  );
}
