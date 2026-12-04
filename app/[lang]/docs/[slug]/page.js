import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import Link from 'next/link';
import { CommitList } from '@/components/Commits';
import { ui } from '@/lib/i18n';
import { pages } from '@/lib/nav';
import { doc, fnUrl, commitsFor } from '@/lib/data';
import { renderMarkdown } from '@/lib/md';

export const dynamicParams = false;
export const generateStaticParams = () => pages('en').map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  return { title: pages(lang).find((p) => p.slug === slug).title };
}

export default async function DocPage({ params }) {
  const { lang, slug } = await params;
  const t = ui(lang);
  const list = pages(lang);
  const i = list.findIndex((p) => p.slug === slug);
  const page = list[i];
  const { source, fallback } = doc(lang, slug);
  const { html, toc } = renderMarkdown(source, lang, (n) => fnUrl(lang, n));
  const called = [...new Set(source.match(/\bsce[A-Z]\w*/g) || [])].filter((n) => fnUrl(lang, n)).sort();
  const commits = page.paths.length ? commitsFor(page.paths, 6) : [];
  const prev = list[i - 1];
  const next = list[i + 1];
  return (
    <div className="page reading">
      <article>
        <h1>{page.title}</h1>
        {page.summary && <p className="lead">{page.summary}</p>}
        <p className="meta"><a href={`/ai/${lang}/docs/${slug}.md`}><FileText aria-hidden="true" />{t.asMarkdown}</a></p>
        {fallback && <aside className="callout note"><p>{t.fallback}</p></aside>}
        <div className="prose" lang={fallback ? 'en' : undefined} dangerouslySetInnerHTML={{ __html: html }} />
        {called.length > 0 && (
          <section>
            <h2>{t.pageCalls}</h2>
            <ul className="symbols">{called.map((n) => <li key={n}><Link href={fnUrl(lang, n)} prefetch={false}><code>{n}</code></Link></li>)}</ul>
          </section>
        )}
        {commits.length > 0 && (
          <section>
            <h2>{t.recentCommits}</h2>
            <CommitList lang={lang} t={t} commits={commits} />
          </section>
        )}
        <nav className="pager">
          {prev ? <Link href={`/${lang}/docs/${prev.slug}/`}><small><ChevronLeft aria-hidden="true" />{t.prev}</small>{prev.title}</Link> : <span />}
          {next && <Link href={`/${lang}/docs/${next.slug}/`} className="next"><small>{t.next}<ChevronRight aria-hidden="true" /></small>{next.title}</Link>}
        </nav>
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
