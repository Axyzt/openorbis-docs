import Link from 'next/link';
import ApiHeader from '@/components/ApiHeader';
import { json } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => json('api').map((h) => ({ header: h.slug }));

export async function generateMetadata({ params }) {
  const { header } = await params;
  return { title: json('api').find((h) => h.slug === header).file };
}

export default async function Page({ params }) {
  const { header } = await params;
  const h = json('api').find((x) => x.slug === header);
  const { commit } = json('stats');
  return (
    <div className="reading single">
      <article className="glass">
        <p><Link href="/api-reference/">Tous les headers</Link></p>
        <h1>{h.file}</h1>
        <p className="lead">
          <code>#include &lt;orbis/{h.file}&gt;</code>{' '}
          <a href={`https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/blob/${commit}/include/orbis/${h.file}`} target="_blank" rel="noreferrer">Voir le source</a>
        </p>
        <ApiHeader header={h} />
      </article>
    </div>
  );
}
