import { changelog } from '@/lib/data';
import { renderMarkdown } from '@/lib/md';

export const metadata = { title: 'Changelog' };

export default function Page() {
  const { html } = renderMarkdown(changelog().replace(/^# Changelog\s*/, ''));
  return (
    <div className="reading single"><article className="glass">
      <h1>Changelog</h1>
      <p className="lead">Reproduit depuis le dépôt, en anglais. Il s’arrête à la v0.5.2 ; les versions suivantes sont décrites sur la page <a href="https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases">Releases</a>.</p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article></div>
  );
}
