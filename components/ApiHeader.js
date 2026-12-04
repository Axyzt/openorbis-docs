'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Inline from './Inline';

export default function ApiHeader({ lang, t, slug, header }) {
  const [q, setQ] = useState('');
  useEffect(() => { setQ(new URLSearchParams(location.search).get('q') || ''); }, []);
  const has = (s) => s.toLowerCase().includes(q.toLowerCase());
  const known = header.functions.filter((f) => f.sig && has(f.name));
  const unknown = header.functions.filter((f) => !f.sig && has(f.name));
  const types = header.types.filter((x) => has(x.name) || (q && has(x.code)));
  const macros = header.macros.filter((m) => has(m.name));
  const empty = !known.length && !unknown.length && !types.length && !macros.length;

  return (
    <>
      <input className="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.filter} aria-label={t.filter} />
      {empty && <p>{t.nothing}</p>}
      {known.length > 0 && (
        <section>
          <h2>{t.withProto} ({known.length})</h2>
          <ul className="fns">
            {known.map((f) => (
              <li key={f.name}>
                <Link href={`/${lang}/api/${slug}/${f.name}/`} prefetch={false}><code>{f.name}</code></Link>
                {f.note && <p><Inline text={f.note} /></p>}
                <pre><code>{f.sig}</code></pre>
              </li>
            ))}
          </ul>
        </section>
      )}
      {types.length > 0 && (
        <section>
          <h2>{t.types} ({types.length})</h2>
          {types.map((x, i) => (
            <details key={`${x.name}-${i}`} open={types.length < 4}>
              <summary><code>{x.name}</code> <small>{x.kind}</small></summary>
              {x.doc && <p>{x.doc}</p>}
              <figure className="code"><figcaption><span>c</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{x.code}</code></pre></figure>
            </details>
          ))}
        </section>
      )}
      {macros.length > 0 && (
        <section>
          <h2>{t.constants} ({macros.length})</h2>
          <div className="table"><table><tbody>
            {macros.map((m, i) => <tr key={`${m.name}-${i}`}><td><code>{m.name}</code></td><td><code>{m.value}</code></td></tr>)}
          </tbody></table></div>
        </section>
      )}
      {unknown.length > 0 && (
        <section>
          <h2>{t.withoutProto} ({unknown.length})</h2>
          <p>{t.withoutProtoText}</p>
          <div className="table"><table>
            <thead><tr><th>{t.symbol}</th><th>NID</th><th>{t.link}</th></tr></thead>
            <tbody>{unknown.map((f) => <tr key={f.name}><td><code>{f.name}</code></td><td><code>{f.nid}</code></td><td>{f.lib && <code>-l{f.lib}</code>}</td></tr>)}</tbody>
          </table></div>
        </section>
      )}
    </>
  );
}
