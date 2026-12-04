import Detector from '@/components/Detector';
import { ui } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).libsPage };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  return (
    <div className="page">
      <h1>{t.libsPage}</h1>
      <p className="lead">{t.libsPaste}</p>
      <Detector lang={lang} t={t} />
    </div>
  );
}
