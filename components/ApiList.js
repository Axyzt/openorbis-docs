'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function ApiList({ headers }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('name');
  const rows = headers.filter((h) => h.file.toLowerCase().includes(q.toLowerCase()));
  if (sort === 'known') rows.sort((a, b) => b.known - a.known);
  else rows.sort((a, b) => a.file.localeCompare(b.file));
  return (
    <>
      <div className="controls">
        <input className="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrer les headers (Pad, Net, kernel…)" aria-label="Filtrer les headers" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier">
          <option value="name">Par nom</option>
          <option value="known">Les mieux documentés</option>
        </select>
      </div>
      {!rows.length && <p>Aucun header ne porte ce nom.</p>}
      <ul className="headers">
        {rows.map((h) => (
          <li key={h.slug}>
            <Link href={`/api-reference/${h.slug}/`} prefetch={false}>
              <code>{h.file}</code>
              <small>{h.total ? `${h.known} prototypes sur ${h.total} fonctions` : `${h.types} types, ${h.macros} constantes`}</small>
              {h.total > 0 && <meter min="0" max={h.total} value={h.known} aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
