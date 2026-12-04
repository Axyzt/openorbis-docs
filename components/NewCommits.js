'use client';
import { useEffect, useState } from 'react';

const API = 'https://api.github.com/repos/OpenOrbis/OpenOrbis-PS4-Toolchain/commits?per_page=30';

// Compare en direct le dépôt GitHub à l'instantané du site.
export default function NewCommits({ t, known }) {
  const [state, setState] = useState({ status: 'loading', items: [] });

  useEffect(() => {
    const stop = new AbortController();
    fetch(API, { signal: stop.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((list) => {
        // la liste est triée du plus récent au plus ancien : on s'arrête au premier commit connu
        const at = list.findIndex((c) => known.some((h) => c.sha.startsWith(h)));
        setState({ status: 'ok', items: at < 0 ? list : list.slice(0, at), full: at < 0 });
      })
      .catch((e) => { if (e.name !== 'AbortError') setState({ status: 'error', items: [] }); });
    return () => stop.abort();
  }, [known]);

  const { status, items, full } = state;
  if (status === 'loading') return <p className="meta">{t.ghChecking}</p>;
  if (status === 'error') return <p className="meta">{t.ghError}</p>;
  if (!items.length) return <p className="meta">{t.ghSame}</p>;
  return (
    <aside className="news">
      <p>{items.length}{full ? '+' : ''} {t.ghNew}</p>
      <ul>{items.map((c) => <li key={c.sha}><a href={c.html_url} target="_blank" rel="noreferrer">{c.commit.message.split('\n')[0]}</a> <code>{c.sha.slice(0, 7)}</code></li>)}</ul>
    </aside>
  );
}
