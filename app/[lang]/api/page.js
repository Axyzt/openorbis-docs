import HeaderList from '@/components/HeaderList';
import { ui } from '@/lib/i18n';
import { json } from '@/lib/data';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).api };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  const s = json('stats');
  const headers = json('api').map((h) => ({ file: h.file, slug: h.slug, total: h.functions.length, known: h.functions.filter((f) => f.known).length, types: h.types.length, macros: h.macros.length }));
  return (
    <div className="page">
      <h1>{t.api}</h1>
      <p className="lead">{s.headers} {t.headers.toLowerCase()}, {s.functions} {t.functions.toLowerCase()}, {s.known} {t.withProto.toLowerCase()}.</p>
      <HeaderList lang={lang} t={t} headers={headers} />
    </div>
  );
}
