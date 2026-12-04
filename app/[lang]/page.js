import Link from 'next/link';
import { BookOpen, Braces, Download, Link2, Play } from 'lucide-react';
import Lookup from '@/components/Lookup';
import { CommitList } from '@/components/Commits';
import { ui } from '@/lib/i18n';
import { nav } from '@/lib/nav';
import { json } from '@/lib/data';
import { highlight } from '@/lib/md';

const BUILD = `clang++ --target=x86_64-pc-freebsd12-elf -fPIC -funwind-tables -c \\
  -isysroot $OO_PS4_TOOLCHAIN -isystem $OO_PS4_TOOLCHAIN/include \\
  -isystem $OO_PS4_TOOLCHAIN/include/c++/v1 -o main.o main.cpp
ld.lld -m elf_x86_64 -pie --script $OO_PS4_TOOLCHAIN/link.x --eh-frame-hdr \\
  -L$OO_PS4_TOOLCHAIN/lib -lc -lkernel -lc++ $OO_PS4_TOOLCHAIN/lib/crt1.o main.o -o app.elf
create-fself -in=app.elf -out=app.oelf --eboot "eboot.bin" --paid 0x3800000000000011
create-gp4 -out pkg.gp4 --content-id=$CONTENT_ID --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png sce_module/libc.prx sce_module/libSceFios2.prx"
PkgTool.Core pkg_build pkg.gp4 .`;

export default async function Home({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  const stats = json('stats');
  const commits = json('commits');
  const page = (slug) => nav(lang).flatMap((g) => g.items).find((p) => p.slug === slug).title;
  const entries = [
    ['docs/installation', Download, page('installation')],
    ['docs/first-project', Play, page('first-project')],
    ['official', BookOpen, t.official, t.officialLead],
    ['api', Braces, t.api, `${stats.functions.toLocaleString(lang)} · ${stats.headers} headers`],
    ['libs', Link2, t.libsPage, t.libsPaste],
  ];
  return (
    <div className="page home">
      <h1>{t.homeTitle}</h1>
      <p className="lead">{t.homeLead}</p>
      <div className="split">
        <div>
          <Lookup lang={lang} t={t} count={7} />
          <h2>{t.homeBuild}</h2>
          <figure className="code">
            <figcaption><span>bash</span><button type="button" data-copy>{t.copy}</button></figcaption>
            <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: highlight(BUILD, 'bash') }} /></pre>
          </figure>

        </div>
          <ul className="entries">
            {entries.map(([href, Icon, label, note]) => (
              <li key={href}>
                <Link href={`/${lang}/${href}/`} prefetch={false}>
                  <Icon aria-hidden="true" />
                  <span><b>{label}</b>{note && <small>{note}</small>}</span>
                </Link>
              </li>
            ))}
          </ul>
      </div>

      <div className="contents">
        {nav(lang).map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul>{g.items.map((p) => <li key={p.slug}><Link href={`/${lang}/docs/${p.slug}/`} prefetch={false}>{p.title}</Link></li>)}</ul>
          </section>
        ))}
      </div>

      <h2>{t.homeCommits}</h2>
      <CommitList lang={lang} t={t} commits={commits.slice(0, 8)} />
      <p><Link href={`/${lang}/history/`}>{t.allCommits} ({stats.commits})</Link></p>
      <footer>{t.generated} <Link href={`/${lang}/history/${stats.commit}/`}><code>{stats.commit}</code></Link> ({stats.date}). <Link href={`/${lang}/docs/credits/`}>GPLv3</Link></footer>
    </div>
  );
}
