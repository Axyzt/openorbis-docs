import NidTool from '@/components/NidTool';
import { ui } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).nid };
}

export default async function Page({ params }) {
  const t = ui((await params).lang);
  return (
    <div className="page">
      <h1>{t.nid}</h1>
      <p className="lead">{t.nidLead}</p>
      <NidTool t={t} />
    </div>
  );
}
