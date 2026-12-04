import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '../globals.css';
import Shell from '@/components/Shell';
import { LANGS, ui } from '@/lib/i18n';
import { nav } from '@/lib/nav';

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const viewport = { themeColor: '#0f1115' };

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: { default: `OpenOrbis — ${ui(lang).site}`, template: '%s — OpenOrbis' }, description: ui(lang).site, icons: '/icon.svg' };
}

export default async function Layout({ children, params }) {
  const { lang } = await params;
  const groups = nav(lang).map((g) => ({ title: g.title, items: g.items.map(({ slug, title }) => ({ slug, title })) }));
  return (
    <html lang={lang}>
      <body>
        <Shell lang={lang} t={ui(lang)} groups={groups}>{children}</Shell>
      </body>
    </html>
  );
}
