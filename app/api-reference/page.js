import ApiList from '@/components/ApiList';
import { json } from '@/lib/data';

export const metadata = { title: 'Référence API' };

export default function Page() {
  const headers = json('api').map((h) => ({
    file: h.file, slug: h.slug, total: h.functions.length,
    known: h.functions.filter((f) => f.known).length, types: h.types.length, macros: h.macros.length,
  }));
  const s = json('stats');
  return (
    <div className="reading single">
      <article className="glass">
        <h1>Référence API</h1>
        <p className="lead">Extraite automatiquement de include/orbis (commit {s.commit}). Les prototypes viennent de la rétro-ingénierie : ils peuvent contenir des erreurs.</p>
        <ApiList headers={headers} />
      </article>
    </div>
  );
}
