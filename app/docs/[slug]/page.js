import Link from 'next/link';
import { PAGES } from '@/lib/nav';
import { doc } from '@/lib/data';
import { renderMarkdown } from '@/lib/md';

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = PAGES.find((p) => p.slug === slug);
  return { title: page.title, description: page.summary };
}

export default async function DocPage({ params }) {
  const { slug } = await params;
  const i = PAGES.findIndex((p) => p.slug === slug);
  const page = PAGES[i];
  const { html, toc } = renderMarkdown(doc(slug));
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  return (
    <div className="reading">
      <article className="glass">
        <h1>{page.title}</h1>
        <p className="lead">{page.summary}</p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <nav className="pager" aria-label="Pages voisines">
          {prev ? <Link href={`/docs/${prev.slug}/`}><small>Précédent</small>{prev.title}</Link> : <span />}
          {next && <Link href={`/docs/${next.slug}/`} className="next"><small>Suivant</small>{next.title}</Link>}
        </nav>
      </article>
      {toc.length > 1 && (
        <aside className="toc">
          <p>Sur cette page</p>
          <ul>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} dangerouslySetInnerHTML={{ __html: t.text }} /></li>)}</ul>
        </aside>
      )}
    </div>
  );
}
