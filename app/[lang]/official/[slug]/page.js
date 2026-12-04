import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { ui } from '@/lib/i18n';
import { fnUrl } from '@/lib/data';
import { renderUpstream, upstream } from '@/lib/upstream';

export const dynamicParams = false;
export const generateStaticParams = () => upstream().map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: upstream().find((d) => d.slug === slug).title };
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  const t = ui(lang);
  const d = upstream().find((x) => x.slug === slug);
  const { html, toc } = renderUpstream(d, lang, (n) => fnUrl(lang, n));
  const titled = /^\s*# /.test(d.body);
  return (
    <div className="page reading">
      <article>
        <p className="crumb"><Link href={`/${lang}/official/`}>{t.official}</Link> / {d.repo}</p>
        {!titled && <h1>{d.title}</h1>}
        <p className="meta"><a href={d.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />{t.origin} : {d.path}</a></p>
        <div className="prose" lang="en" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      {toc.length > 1 && (
        <aside className="toc">
          <p>{t.onPage}</p>
          <ul>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} dangerouslySetInnerHTML={{ __html: h.text }} /></li>)}</ul>
        </aside>
      )}
    </div>
  );
}
