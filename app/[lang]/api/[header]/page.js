import ApiHeader from '@/components/ApiHeader';
import { CommitList } from '@/components/Commits';
import { ui } from '@/lib/i18n';
import { json, calls, commitsFor, REPO } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => json('api').map((h) => ({ header: h.slug }));

export async function generateMetadata({ params }) {
  const { header } = await params;
  return { title: json('api').find((h) => h.slug === header).file };
}

export default async function Page({ params }) {
  const { lang, header } = await params;
  const t = ui(lang);
  const h = json('api').find((x) => x.slug === header);
  const notes = calls();
  const l = lang === 'fr' ? 'fr' : 'en';
  const file = `include/orbis/${h.file}`;
  const history = commitsFor([file]);
  const slim = {
    file: h.file,
    functions: h.functions.map((f) => (f.known
      ? { name: f.name, sig: f.sig, nid: f.nid, lib: f.libs[0] || '', note: notes[f.name]?.[l] || f.doc }
      : { name: f.name, nid: f.nid, lib: f.libs[0] || '' })),
    types: h.types.map(({ name, kind, code, doc }) => ({ name, kind, code, doc })),
    macros: h.macros,
  };
  return (
    <div className="page">
      <h1><code>{h.file}</code></h1>
      <p className="meta"><a href={`${REPO}/blob/${json('stats').commit}/${file}`}>{t.source}</a> <a href={`/ai/${l}/api/${h.slug}.md`}>{t.asMarkdown}</a></p>
      <figure className="code"><figcaption><span>c</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{`#include <orbis/${h.file}>`}</code></pre></figure>
      <ApiHeader lang={lang} t={t} slug={h.slug} header={slim} />
      {history.length > 0 && (
        <section>
          <h2>{t.fileHistory} ({history.length})</h2>
          <CommitList lang={lang} t={t} commits={history.slice(0, 15)} />
        </section>
      )}
    </div>
  );
}
