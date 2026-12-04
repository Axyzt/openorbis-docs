'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LANGS, LANG_NAMES } from '@/lib/i18n';
import Search from './Search';

export default function Shell({ lang, t, groups, children }) {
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
        btn.textContent = t.copied;
      } catch {
        btn.textContent = t.copyFail;
      }
      setTimeout(() => { btn.textContent = t.copy; }, 1600);
    };
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, [t]);

  const switchTo = (l) => {
    try { localStorage.setItem('lang', l); } catch { /* stockage indisponible */ }
    // changement de <html lang> : navigation complète
    location.assign(path.replace(/^\/\w\w/, `/${l}`) + location.search + location.hash);
  };

  const item = (href, label) => (
    <li key={href}><Link href={href} prefetch={false} aria-current={path === href ? 'page' : undefined}>{label}</Link></li>
  );
  const ref = [['api', t.api], ['history', t.history], ['errors', t.errors], ['sysmodules', t.sysmodules], ['nid', t.nid], ['changelog', t.changelog], ['ai', t.ai]];

  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <header className="top">
        <button type="button" className="burger" aria-expanded={menu} aria-label={t.menu} onClick={() => setMenu(!menu)}><span /><span /><span /></button>
        <Link href={`/${lang}/`} className="brand">OpenOrbis <small>PS4</small></Link>
        <Search lang={lang} t={t} />
        <select className="langs" value={lang} onChange={(e) => switchTo(e.target.value)} aria-label={t.language}>
          {LANGS.map((l) => <option key={l} value={l}>{LANG_NAMES[l]}</option>)}
        </select>
        <a className="repo" href="https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain" target="_blank" rel="noreferrer">GitHub</a>
      </header>
      <nav className={`side ${menu ? 'open' : ''}`} aria-label={t.menu}>
        <p>{t.tools}</p>
        <ul>{[['studio', lang === 'fr' ? 'Atelier à blocs' : lang === 'es' ? 'Taller de bloques' : lang === 'nl' ? 'Blokkenatelier' : 'Block studio'], ['new', t.projPage], ['libs', t.libsPage]].map(([p, label]) => item(`/${lang}/${p}/`, label))}</ul>
        <p>{t.reference}</p>
        <ul>{ref.map(([p, label]) => item(`/${lang}/${p}/`, label))}</ul>
        {groups.map((g) => (
          <div key={g.title}>
            <p>{g.title}</p>
            <ul>{g.items.map((p) => item(`/${lang}/docs/${p.slug}/`, p.title))}</ul>
          </div>
        ))}
      </nav>
      {menu && <button type="button" className="veil" aria-label={t.menu} onClick={() => setMenu(false)} />}
      <main id="content">{children}</main>
    </>
  );
}
