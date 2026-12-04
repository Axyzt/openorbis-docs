import { studioText } from '@/lib/studio-i18n';
import Link from 'next/link';
import Live from '@/components/Live';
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
  const sx = studioText(lang);
  const title = (slug) => nav(lang).flatMap((g) => g.items).find((p) => p.slug === slug).title;
  const names = ['scePadOpen', 'sceVideoOutSubmitFlip', 'sceKernelUsleep', 'sceAudioOutOutput', 'sceUserServiceInitialize', 'sceSysmoduleLoadModule', 'sceNetPoolCreate'];
  const tile = (i, kind, href, children) => {
    const [sec, size = ''] = kind.split(' ');
    return <Link className={`tile ${size}`} data-sec={sec} style={{ '--i': i }} href={`/${lang}/${href}/`} prefetch={false}>{children}</Link>;
  };
  return (
    <div className="page home">
      <h1>{t.homeTitle}</h1>
      <p className="lead">{t.homeLead}</p>
      <Lookup lang={lang} t={t} count={3} />

      <nav className="tiles" aria-label={t.tools}>
        {tile(0, 'tools big', 'studio', <><span className="stack" aria-hidden="true"><i>{sx.b_pressed} CROSS</i><i>{sx.b_add} +1</i><i>{sx.b_rumble}</i></span><b>{sx.page}</b><span>{sx.lead}</span></>)}
        {tile(1, 'ref wide', 'api', <><span className="num">{stats.functions.toLocaleString(lang)}</span><Live items={names} delay={600} /><b>{t.api}</b></>)}
        {tile(2, 'g0', 'docs/installation', <b>{title('installation')}</b>)}
        {tile(3, 'g1', 'new', <b>{t.projPage}</b>)}
        {tile(4, 'g4 wide', 'history', <><Live items={commits.slice(0, 6).map((c) => c.subject)} delay={1900} every={4100} /><b>{t.history}</b><span>{stats.commits} commits</span></>)}
        {tile(5, 'g2', 'libs', <b>{t.libsPage}</b>)}
        {tile(6, 'g3', 'nid', <b>{t.nid}</b>)}
        {tile(7, 'g5', 'errors', <><span className="num">{stats.errors}</span><b>{t.errors}</b></>)}
        {tile(8, 'g6', 'ai', <b>{t.ai}</b>)}
        {tile(9, 'g0 wide', 'docs/first-project', <b>{title('first-project')}</b>)}
      </nav>

      <h2>{t.homeBuild}</h2>
      <figure className="code">
        <figcaption><span>bash</span><button type="button" data-copy>{t.copy}</button></figcaption>
        <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: highlight(BUILD, 'bash') }} /></pre>
      </figure>

      <div className="contents">
        {nav(lang).map((g, i) => (
          <section key={g.title} data-sec={`g${i}`}>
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
