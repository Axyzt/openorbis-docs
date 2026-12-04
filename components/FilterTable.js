'use client';
import { useState } from 'react';

export default function FilterTable({ t, columns, rows, placeholder }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const shown = rows.filter((r) => r.join(' ').toLowerCase().includes(query));
  return (
    <>
      <input className="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label={t.filter} />
      <p aria-live="polite" className="meta">{shown.length} {t.of} {rows.length}</p>
      <div className="table"><table>
        <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{shown.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}><code>{c}</code></td>)}</tr>)}</tbody>
      </table></div>
    </>
  );
}
