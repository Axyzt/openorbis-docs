import FilterTable from '@/components/FilterTable';
import { ui } from '@/lib/i18n';
import { json } from '@/lib/data';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).sysmodules };
}

export default async function Page({ params }) {
  const t = ui((await params).lang);
  return (
    <div className="page">
      <h1>{t.sysmodules}</h1>
      <p className="lead">{t.sysLead}</p>
      <FilterTable t={t} columns={[t.constant, t.id, t.library]} rows={json('sysmodules').map((m) => [m.name, m.id, m.lib])} placeholder="FREETYPE, 0x008A" />
    </div>
  );
}
