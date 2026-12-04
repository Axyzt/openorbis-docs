import '@fontsource-variable/syne';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import Shell from '@/components/Shell';

export const metadata = {
  title: { default: 'OpenOrbis — documentation du toolchain PS4', template: '%s — OpenOrbis docs' },
  description: 'Documentation francophone non officielle du toolchain homebrew OpenOrbis PS4.',
};

export const viewport = { themeColor: '#081022' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="sky" aria-hidden="true"><i /><i /><i /></div>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
