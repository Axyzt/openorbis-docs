'use client';
import { useEffect, useState } from 'react';

export default function ApiHeader({ header }) {
  const [q, setQ] = useState('');
  useEffect(() => { setQ(new URLSearchParams(location.search).get('q') || ''); }, []);
  const has = (s) => s.toLowerCase().includes(q.toLowerCase());
  const known = header.functions.filter((f) => f.known && has(f.name));
  const unknown = header.functions.filter((f) => !f.known && has(f.name));
  const types = header.types.filter((t) => has(t.name) || (q && has(t.code)));
  const macros = header.macros.filter((m) => has(m.name));
  const empty = !known.length && !unknown.length && !types.length && !macros.length;

  return (
    <>
      <input className="filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrer ce header" aria-label="Filtrer ce header" />
      {empty && <p>{q ? 'Aucun symbole ne correspond à ce filtre.' : 'Ce header ne déclare aucun symbole propre.'}</p>}
      {known.length > 0 && (
        <section>
          <h2>Fonctions avec prototype ({known.length})</h2>
          {known.map((f, i) => (
            <figure className="code fn" key={`${f.name}-${i}`}>
              <figcaption><span>{f.name}</span><button type="button" data-copy>Copier</button></figcaption>
              {f.doc && <p>{f.doc}</p>}
              <pre><code>{f.sig}</code></pre>
            </figure>
          ))}
        </section>
      )}
      {types.length > 0 && (
        <section>
          <h2>Types ({types.length})</h2>
          {types.map((t, i) => (
            <details key={`${t.name}-${i}`} open={types.length < 4}>
              <summary><code>{t.name}</code> <small>{t.kind}</small></summary>
              {t.doc && <p>{t.doc}</p>}
              <figure className="code"><figcaption><span>c</span><button type="button" data-copy>Copier</button></figcaption><pre><code>{t.code}</code></pre></figure>
            </details>
          ))}
        </section>
      )}
      {macros.length > 0 && (
        <section>
          <h2>Constantes ({macros.length})</h2>
          <div className="table"><table><tbody>
            {macros.map((m, i) => <tr key={`${m.name}-${i}`}><td><code>{m.name}</code></td><td><code>{m.value}</code></td></tr>)}
          </tbody></table></div>
        </section>
      )}
      {unknown.length > 0 && (
        <section>
          <h2>Symboles sans prototype ({unknown.length})</h2>
          <p>Le nom est connu, mais le header déclare <code>void nom();</code> : paramètres et retour restent à reconstituer.</p>
          <ul className="symbols">{unknown.map((f, i) => <li key={`${f.name}-${i}`}><code>{f.name}</code></li>)}</ul>
        </section>
      )}
    </>
  );
}
