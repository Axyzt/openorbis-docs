import Link from 'next/link';
import { ui, LANGS } from '@/lib/i18n';
import { GROUPS, upstream } from '@/lib/upstream';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).official };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  const i = Math.max(0, LANGS.indexOf(lang));
  const docs = upstream();
  return (
    <div className="page">
      <h1>{t.official}</h1>
      <p className="lead">{t.officialLead}</p>
      <div className="contents">
        {GROUPS.map(([id, titles]) => (
          <section key={id}>
            <h2>{titles[i]}</h2>
            <ul>{docs.filter((d) => d.group === id).map((d) => <li key={d.slug}><Link href={`/${lang}/official/${d.slug}/`} prefetch={false}>{d.title}</Link></li>)}</ul>
          </section>
        ))}
      </div>
      <p className="meta">{t.officialNot}</p>
    </div>
  );
}
