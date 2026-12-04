'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, TOOLS } from '@/lib/nav';
import Search from './Search';

export default function Shell({ children }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    setMenu(false);
    document.querySelector('.side [aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [path]);

  useEffect(() => {
    const onClick = async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const text = btn.closest('figure').querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copié';
      } catch {
        btn.textContent = 'Copie impossible';
      }
      setTimeout(() => { btn.textContent = 'Copier'; }, 1600);
    };
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  const link = (href, label) => (
    <li key={href}><Link href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link></li>
  );

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header className="top glass">
        <button type="button" className="burger" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
        <Link href="/" className="brand"><b aria-hidden="true" />OpenOrbis <small>docs PS4</small></Link>
        <Search />
        <a className="repo" href="https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain" target="_blank" rel="noreferrer">GitHub</a>
      </header>
      <nav className={`side glass ${menu ? 'open' : ''}`} aria-label="Documentation">
        <p>Référence</p>
        <ul>{TOOLS.map(([href, label]) => link(href, label))}</ul>
        {NAV.map((g) => (
          <div key={g.title}>
            <p>{g.title}</p>
            <ul>{g.items.map(([slug, label]) => link(`/docs/${slug}/`, label))}</ul>
          </div>
        ))}
      </nav>
      {menu && <button type="button" className="veil" aria-label="Fermer le menu" onClick={() => setMenu(false)} />}
      <main id="contenu">{children}</main>
    </>
  );
}
