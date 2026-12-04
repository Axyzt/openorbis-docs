import Link from 'next/link';

export function CommitList({ lang, t, commits }) {
  const days = [];
  for (const c of commits) {
    if (days.at(-1)?.date !== c.date) days.push({ date: c.date, items: [] });
    days.at(-1).items.push(c);
  }
  return (
    <div className="log">
      {days.map((d) => (
        <section key={`${d.date}-${d.items[0].hash}`}>
          <time dateTime={d.date}>{new Date(d.date).toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>
          <ul>
            {d.items.map((c) => (
              <li key={c.hash}>
                <Link href={`/${lang}/history/${c.hash}/`} prefetch={false}><span lang="en">{c.subject}</span></Link>
                <small>{c.author}{c.merge ? `, ${t.merge}` : ''}</small>
                <code>{c.hash}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
