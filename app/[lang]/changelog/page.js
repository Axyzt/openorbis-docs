import { ui } from '@/lib/i18n';
import { changelog } from '@/lib/data';
import { renderMarkdown } from '@/lib/md';

export const metadata = { title: 'Changelog' };

export default async function Page({ params }) {
  const { lang } = await params;
  const t = ui(lang);
  const { html } = renderMarkdown(changelog().replace(/^# Changelog\s*/, ''), lang);
  return (
    <div className="page">
      <h1>{t.changelog}</h1>
      <p className="lead">{t.changelogLead} <a href="https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases">Releases</a></p>
      <div className="prose" lang="en" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
