'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { loadSymbols, symbolUrl } from './symbols';
import { detect } from '@/lib/detect';

const EXAMPLE = 'sceUserServiceInitialize(NULL);\nscePadInit();\nint pad = scePadOpen(userID, 0, 0, NULL);\nsceKernelUsleep(16000);';

export default function Detector({ lang, t }) {
  const [symbols, setSymbols] = useState(null);
  const [failed, setFailed] = useState(false);
  const [code, setCode] = useState(EXAMPLE);
  useEffect(() => { loadSymbols().then(setSymbols).catch(() => setFailed(true)); }, []);
  const r = symbols ? detect(code, symbols) : null;

  return (
    <>
      <textarea rows="10" value={code} onChange={(e) => setCode(e.target.value)} aria-label={t.libsPaste} spellCheck="false" />
      <label className="file">{t.libsFile}<input type="file" accept=".c,.cpp,.h,.hpp" multiple onChange={async (e) => { const texts = await Promise.all([...e.target.files].map((f) => f.text())); if (texts.length) setCode(texts.join('\n')); }} /></label>
      {failed && <p>{t.indexError}</p>}
      {r && !r.found.length && <p>{t.libsNone}</p>}
      {r && r.found.length > 0 && (
        <>
          <h2>Makefile</h2>
          <figure className="code"><figcaption><span>makefile</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{`LIBS := ${r.libs.map((l) => `-l${l}`).join(' ')}`}</code></pre></figure>
          <h2>{t.headers}</h2>
          <figure className="code"><figcaption><span>c</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{r.headers.map((h) => `#include <orbis/${h}.h>`).join('\n')}</code></pre></figure>
          {r.modules.length > 0 && (
            <>
              <h2>{t.libsModules}</h2>
              <figure className="code"><figcaption><span>c</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{r.modules.map((m) => `sceSysmoduleLoadModule(${m});`).join('\n')}</code></pre></figure>
            </>
          )}
          <div className="table"><table>
            <thead><tr><th>{t.symbol}</th><th>{t.header}</th><th>{t.link}</th></tr></thead>
            <tbody>{r.found.map((f) => <tr key={f.name}><td><Link href={symbolUrl(lang, [f.name, f.header, f.known])} prefetch={false}><code>{f.name}</code></Link></td><td><code>{f.header}</code></td><td>{f.lib ? <code>-l{f.lib}</code> : t.noLib}</td></tr>)}</tbody>
          </table></div>
        </>
      )}
      {r && r.unknown.length > 0 && <p>{t.libsUnknown} {r.unknown.map((n) => <code key={n}>{n} </code>)}</p>}
      <p className="meta">{t.libsNote}</p>
    </>
  );
}
