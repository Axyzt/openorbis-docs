'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function HeaderList({ lang, t, headers }) {
  const [q, setQ] = useState('');
  const rows = headers.filter((h) => h.file.toLowerCase().includes(q.toLowerCase())).sort((a, b) => (b.total > 0) - (a.total > 0) || a.file.localeCompare(b.file));
  return (
    <>
      <input className="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.filterHeaders} aria-label={t.filterHeaders} />
      <div className="table"><table>
        <thead><tr><th>{t.header}</th><th>{t.functions}</th><th>{t.withProto}</th><th>{t.types}</th><th>{t.constants}</th></tr></thead>
        <tbody>
          {rows.map((h) => (
            <tr key={h.slug}>
              <td><Link href={`/${lang}/api/${h.slug}/`} prefetch={false}><code>{h.file}</code></Link></td>
              <td>{h.total}</td><td>{h.known}</td><td>{h.types}</td><td>{h.macros}</td>
            </tr>
          ))}
          {!rows.length && <tr><td colSpan="5">{t.nothing}</td></tr>}
        </tbody>
      </table></div>
    </>
  );
}
