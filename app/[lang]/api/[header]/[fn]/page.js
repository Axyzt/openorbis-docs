import Link from 'next/link';
import Inline from '@/components/Inline';
import { CommitList } from '@/components/Commits';
import { ui } from '@/lib/i18n';
import { pages } from '@/lib/nav';
import { json, calls, parseSig, typeIndex, mentions, commitMap, REPO } from '@/lib/data';
import { highlight } from '@/lib/md';

export const dynamicParams = false;
export const generateStaticParams = () => json('api').flatMap((h) => h.functions.filter((f) => f.known).map((f) => ({ header: h.slug, fn: f.name })));

export async function generateMetadata({ params }) {
  return { title: (await params).fn };
}

export default async function CallPage({ params }) {
  const { lang, header, fn } = await params;
  const t = ui(lang);
  const h = json('api').find((x) => x.slug === header);
  const f = h.functions.find((x) => x.name === fn);
  const l = lang === 'fr' ? 'fr' : 'en';
  const note = calls()[fn];
  const { ret, params: args } = parseSig(f.sig, fn);
  const x = json('xref')[fn] || { uses: [], commits: [] };
  const types = typeIndex();
  const typeText = (s) => s.split(/(\b\w+\b)/).map((w, i) => (types.has(w)
    ? <Link key={i} href={`/${lang}/api/${types.get(w)}/?q=${w}`} prefetch={false}>{w}</Link> : w));
  const history = x.commits.map((c) => commitMap().get(c)).filter(Boolean);
  const guides = (mentions(lang).get(fn) || []).map((slug) => pages(lang).find((p) => p.slug === slug)).filter(Boolean);
  const siblings = h.functions.filter((o) => o.known && o.name !== fn);
  const at = siblings.findIndex((o) => o.name > fn);
  const near = siblings.slice(Math.max(0, (at < 0 ? siblings.length : at) - 6), Math.max(12, at + 6));
  const sha = json('stats').commit;
  const code = `#include <orbis/${h.file}>\n\n${f.sig}`;

  return (
    <div className="page call">
      <p className="crumb"><Link href={`/${lang}/api/`}>{t.api}</Link> / <Link href={`/${lang}/api/${header}/`}>{h.file}</Link></p>
      <h1><code>{fn}</code></h1>
      {note ? <p className="lead"><Inline text={note[l]} /></p> : <p className="lead">{t.noNotes}</p>}
      <dl className="facts">
        <dt>{t.header}</dt><dd><code>orbis/{h.file}</code></dd>
        <dt>{t.link}</dt>
        <dd>{f.libs.length ? <code>-l{f.libs[0]}</code> : t.noLib}{f.libs.length > 1 && <small> {t.alsoIn} {f.libs.slice(1).map((n) => `-l${n}`).join(', ')}</small>}</dd>
        <dt>NID</dt><dd><code>{f.nid}</code></dd>
      </dl>
      <p className="meta"><a href={`${REPO}/blob/${sha}/include/orbis/${h.file}#L${f.line}`}>{t.source}</a> <a href={`/ai/${l}/api/${header}.md`}>{t.asMarkdown}</a></p>

      <h2>{t.signature}</h2>
      <figure className="code"><figcaption><span>c</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code className="hljs" dangerouslySetInnerHTML={{ __html: highlight(code, 'c') }} /></pre></figure>
      {f.doc && <><h3>{t.headerDoc}</h3><p lang="en">{f.doc}</p></>}

      <h2>{t.params}</h2>
      {args.length ? (
        <div className="table"><table>
          <thead><tr><th>#</th><th>{t.name}</th><th>{t.type}</th>{note?.params.length > 0 && <th>{t.role}</th>}</tr></thead>
          <tbody>{args.map((a, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{a.name || note?.params[i] ? <code>{a.name || note.params[i].name}</code> : <i>{t.unnamed}</i>}</td>
              <td><code>{typeText(a.type)}</code></td>
              {note?.params.length > 0 && <td><Inline text={note.params[i]?.[l]} /></td>}
            </tr>
          ))}</tbody>
        </table></div>
      ) : <p>{t.noParams}</p>}

      <h2>{t.returns}</h2>
      <p><code>{typeText(ret || 'void')}</code>{note?.ret && <> : <Inline text={note.ret[l]} /></>}</p>

      <h2>{t.usage}</h2>
      {x.uses.length ? x.uses.slice(0, 6).map((u) => (
        <figure className="code" key={`${u.file}:${u.line}`}>
          <figcaption><a href={`${REPO}/blob/${sha}/${u.file}#L${u.line}`}>{u.file}:{u.line}</a><button type="button" data-copy>{t.copy}</button></figcaption>
          <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: highlight(u.code, 'cpp') }} /></pre>
        </figure>
      )) : <p>{t.noUsage}</p>}

      {guides.length > 0 && <><h2>{t.guides}</h2><ul>{guides.map((g) => <li key={g.slug}><Link href={`/${lang}/docs/${g.slug}/`}>{g.title}</Link></li>)}</ul></>}
      {history.length > 0 && <><h2>{t.fnHistory}</h2><CommitList lang={lang} t={t} commits={history} /></>}
      {near.length > 0 && <><h2>{t.related}</h2><ul className="symbols">{near.map((o) => <li key={o.name}><Link href={`/${lang}/api/${header}/${o.name}/`} prefetch={false}><code>{o.name}</code></Link></li>)}</ul></>}
    </div>
  );
}
