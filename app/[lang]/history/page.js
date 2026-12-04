import History from '@/components/History';
import { ui } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).history };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  return (
    <div className="page">
      <h1>{t.history}</h1>
      <History lang={lang} t={t} />
    </div>
  );
}
