'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { findSymbols, loadSymbols, symbolUrl } from './symbols';

export default function Lookup({ lang, t, count = 7 }) {
  const [list, setList] = useState(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('scePad');
  useEffect(() => { loadSymbols().then(setList).catch(() => setFailed(true)); }, []);
  const rows = findSymbols(list, q, count);
  return (
    <div className="lookup">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="scePadOpen" aria-label={t.homeTitle} spellCheck="false" autoComplete="off" />
      <div className="table"><table>
        <thead><tr><th>{t.symbol}</th><th>{t.header}</th><th>{t.link}</th><th>NID</th></tr></thead>
        <tbody>
          {rows.map((s) => (
            <tr key={`${s[1]}/${s[0]}`}>
              <td><Link href={symbolUrl(lang, s)} prefetch={false}><code>{s[0]}</code></Link></td>
              <td><code>{s[1]}</code></td>
              <td>{s[4] && <code>-l{s[4]}</code>}</td>
              <td><code>{s[3]}</code></td>
            </tr>
          ))}
          {!rows.length && <tr><td colSpan="4" className="empty">{failed ? t.indexError : list && q.trim().length >= 3 ? t.noResult : t.searchHint}</td></tr>}
        </tbody>
      </table></div>
    </div>
  );
}
