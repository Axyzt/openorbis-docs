import fs from 'node:fs';
import Generator from '@/components/Generator';
import { ui } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).projPage };
}

export default async function Page({ params }) {
  const t = ui((await params).lang);
  return (
    <div className="page">
      <h1>{t.projPage}</h1>
      <p className="lead">{t.projLead}</p>
      <Generator t={t} template={fs.readFileSync('content/Makefile.template', 'utf8').replace(/\r/g, '')} />
    </div>
  );
}
