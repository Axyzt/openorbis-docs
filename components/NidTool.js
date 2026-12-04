'use client';
import { useEffect, useState } from 'react';

const SUFFIX = '518D64A635DED8C1E6B039B1C3E55230'.match(/../g).map((h) => parseInt(h, 16));

async function nid(name) {
  const data = new Uint8Array([...new TextEncoder().encode(name), ...SUFFIX]);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-1', data)).slice(0, 8).reverse();
  return btoa(String.fromCharCode(...hash)).slice(0, -1).replace(/\//g, '-');
}

export default function NidTool({ t }) {
  const [input, setInput] = useState('sceKernelUsleep\nprintf\nscePadOpen');
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    const names = input.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 200);
    if (!globalThis.crypto?.subtle) {
      setError(t.nidSecure);
      return undefined;
    }
    Promise.all(names.map(async (n) => [n, await nid(n)])).then((r) => live && setRows(r));
    return () => { live = false; };
  }, [input, t]);

  return (
    <>
      <textarea aria-label={t.symbol} rows={6} value={input} onChange={(e) => setInput(e.target.value)} spellCheck="false" />
      {error && <p>{error}</p>}
      <div className="table"><table>
        <thead><tr><th>{t.symbol}</th><th>NID</th></tr></thead>
        <tbody>{rows.map(([n, v], i) => <tr key={i}><td><code>{n}</code></td><td><code>{v}</code></td></tr>)}</tbody>
      </table></div>
    </>
  );
}
