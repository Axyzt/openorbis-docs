'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Pipeline({ stages }) {
  const [i, setI] = useState(0);
  const s = stages[i];
  return (
    <section className="pipeline glass" aria-label="Chaîne de build">
      <ol>
        {stages.map((st, n) => (
          <li key={st.file} className={n <= i ? 'done' : ''}>
            <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
              <code>{st.file}</code><span>{st.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="stage" key={i}>
        <p>{s.text} <Link href={s.href}>{s.more}</Link></p>
        <figure className="code">
          <figcaption><span>{s.tool}</span><button type="button" data-copy>Copier</button></figcaption>
          <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: s.html }} /></pre>
        </figure>
      </div>
    </section>
  );
}
