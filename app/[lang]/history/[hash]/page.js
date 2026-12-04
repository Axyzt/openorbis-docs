import Link from 'next/link';
import { ui } from '@/lib/i18n';
import { json, commitMap, fnsChangedBy, fnUrl, REPO } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => json('commits').map((c) => ({ hash: c.hash }));

export async function generateMetadata({ params }) {
  const c = commitMap().get((await params).hash);
  return { title: `${c.hash} ${c.subject}` };
}

export default async function Page({ params }) {
  const { lang, hash } = await params;
  const t = ui(lang);
  const all = json('commits');
  const i = all.findIndex((c) => c.hash === hash);
  const c = all[i];
  const diff = json('patches')[hash] || [];
  const changed = fnsChangedBy().get(hash) || [];
  const headers = new Map(json('api').map((h) => [`include/orbis/${h.file}`, h.slug]));
  const shown = new Set(diff.map((d) => d.file));
  return (
    <div className="page">
      <p className="crumb"><Link href={`/${lang}/history/`}>{t.history}</Link> / <code>{hash}</code></p>
      <h1 lang="en">{c.subject}</h1>
      <p className="meta">{c.author}, <time dateTime={c.date}>{new Date(c.date).toLocaleDateString(lang, { dateStyle: 'long', timeZone: 'UTC' })}</time>{c.merge && ` (${t.merge})`} <a href={`${REPO}/commit/${c.full}`}>{t.onGithub}</a></p>
      {c.body && <pre className="body" lang="en">{c.body}</pre>}

      {changed.length > 0 && (
        <section>
          <h2>{t.changedCalls} ({changed.length})</h2>
          <ul className="symbols">{changed.slice(0, 200).map((n) => <li key={n}>{fnUrl(lang, n) ? <Link href={fnUrl(lang, n)} prefetch={false}><code>{n}</code></Link> : <code>{n}</code>}</li>)}</ul>
        </section>
      )}

      <h2>{t.files} ({c.files.length})</h2>
      <ul className="filelist">
        {c.files.slice(0, 300).map((f, n) => (
          <li key={f.file}>
            {shown.has(f.file) ? <a href={`#f${diff.findIndex((d) => d.file === f.file)}`}><code>{f.file}</code></a> : <code>{f.file}</code>}
            <span>{f.add === null ? t.binary : <><b className="add">+{f.add}</b> <b className="del">−{f.del}</b></>}</span>
            {headers.has(f.file) && <Link href={`/${lang}/api/${headers.get(f.file)}/`} prefetch={false}>{t.reference}</Link>}
          </li>
        ))}
      </ul>

      <h2>{t.diff}</h2>
      <p className="meta">{diff.length ? t.diffScope : c.merge ? t.mergeDiff : t.noDiff}</p>
      {diff.map((d, n) => (
        <figure className="diff" id={`f${n}`} key={d.file}>
          <figcaption><code>{d.file}</code></figcaption>
          <pre>{d.lines.map((line, k) => <span key={k} className={line[0] === '+' ? 'add' : line[0] === '-' ? 'del' : line.startsWith('@@') ? 'at' : undefined}>{line || ' '}</span>)}</pre>
          {d.cut > 0 && <p>{d.cut} {t.hiddenLines}</p>}
        </figure>
      ))}

      <nav className="pager">
        {all[i + 1] ? <Link href={`/${lang}/history/${all[i + 1].hash}/`} prefetch={false}><small>{t.prev}</small>{all[i + 1].subject}</Link> : <span />}
        {all[i - 1] && <Link href={`/${lang}/history/${all[i - 1].hash}/`} prefetch={false} className="next"><small>{t.next}</small>{all[i - 1].subject}</Link>}
      </nav>
    </div>
  );
}
