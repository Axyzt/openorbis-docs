import FilterTable from '@/components/FilterTable';
import { ui } from '@/lib/i18n';
import { json } from '@/lib/data';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).errors };
}

export default async function Page({ params }) {
  const t = ui((await params).lang);
  return (
    <div className="page">
      <h1>{t.errors}</h1>
      <p className="lead">{t.errorsLead}</p>
      <FilterTable t={t} columns={[t.constant, t.value]} rows={json('errors').map((e) => [e.name, e.code])} placeholder="0x80020002, ENOENT" />
    </div>
  );
}
