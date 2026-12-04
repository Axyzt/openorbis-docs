import { ui } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  return { title: ui((await params).lang).ai };
}

export default async function Page({ params }) {
  const t = ui((await params).lang);
  return (
    <div className="page">
      <h1>{t.ai}</h1>
      <p className="lead">{t.aiLead}</p>
      <h2>{t.aiComplete}</h2>
      <ul>
        <li><a href="/ai/OPENORBIS-COMPLET.fr.md" download>OPENORBIS-COMPLET.fr.md</a> (français)</li>
        <li><a href="/ai/OPENORBIS-COMPLETE.en.md" download>OPENORBIS-COMPLETE.en.md</a> (English)</li>
      </ul>
      <h2>{t.aiIndex}</h2>
      <ul>
        <li><a href="/llms.txt">/llms.txt</a></li>
        <li><a href="/llms-full.txt">/llms-full.txt</a></li>
        <li><a href="/ai/calls.jsonl">/ai/calls.jsonl</a></li>
      </ul>
    </div>
  );
}
