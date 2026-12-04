import fs from 'node:fs';
import Link from 'next/link';
import Studio from '@/components/Studio';
import { ui } from '@/lib/i18n';
import { studioText } from '@/lib/studio-i18n';

const read = (file) => fs.readFileSync(`content/${file}`, 'utf8').replace(/\r/g, '');

export async function generateMetadata({ params }) {
  return { title: studioText((await params).lang).page };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const s = studioText(lang);
  const sources = {
    makefile: read('Makefile.template'), ooH: read('studio/oo.h'), ooCpp: read('studio/oo.cpp'), font: read('studio/oo_font.h'),
    pad: read('studio/pad.cpp'), files: read('studio/files.cpp'), store: read('studio/store.cpp'),
  };
  const shots = { pad: '/studio/pad.png', files: '/studio/files.png', store: '/studio/store.png' };
  return (
    <div className="page wide">
      <h1>{s.page}</h1>
      <p className="lead">{s.lead}</p>
      <p><Link href={`/${lang}/new/`}>{s.simple}</Link></p>
      <Studio s={s} t={ui(lang)} sources={sources} shots={shots} />
    </div>
  );
}
