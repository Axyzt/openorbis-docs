'use client';
import { Binary, Blocks, Bot, Braces, ChevronRight, Code, Download, ExternalLink, Fingerprint, FolderPlus, Hammer, History, Library, LifeBuoy, Link2, Menu, Puzzle, ScrollText, TriangleAlert, Wrench } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LANGS, LANG_NAMES } from '@/lib/i18n';
import Search from './Search';

const PAGE_ICONS = { studio: Blocks, new: FolderPlus, libs: Link2, api: Braces, history: History, errors: TriangleAlert, sysmodules: Puzzle, nid: Fingerprint, changelog: ScrollText, ai: Bot };
// même ordre que les groupes de lib/nav.js
const GROUP_ICONS = [Download, Hammer, Code, Library, Wrench, Binary, LifeBuoy];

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

  const item = (href, label, Icon) => (
    <li key={href}><Link href={href} prefetch={false} aria-current={path === href ? 'page' : undefined}>{Icon && <Icon aria-hidden="true" />}{label}</Link></li>
  );
  const [, , section, slug] = path.split('/');
  const TOOLS = [['studio', { fr: 'Atelier à blocs', en: 'Block studio', es: 'Taller de bloques', nl: 'Blokkenatelier' }[lang]], ['new', t.projPage], ['libs', t.libsPage]];
  const at = section === 'docs' ? groups.findIndex((g) => g.items.some((p) => p.slug === slug)) : -1;
  const group = (id, title, open, children, Icon) => (
    <details className="grp" key={id} open={open}>
      <summary>{Icon && <Icon aria-hidden="true" />}<span>{title}</span><ChevronRight className="chev" aria-hidden="true" /></summary>
      <ul>{children}</ul>
    </details>
  );
  const pageItem = ([p, label]) => item(`/${lang}/${p}/`, label, PAGE_ICONS[p]);
  const ref = [['api', t.api], ['history', t.history], ['errors', t.errors], ['sysmodules', t.sysmodules], ['nid', t.nid], ['changelog', t.changelog], ['ai', t.ai]];

  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <header className="top">
        <button type="button" className="burger" aria-expanded={menu} aria-label={t.menu} onClick={() => setMenu(!menu)}><Menu aria-hidden="true" /></button>
        <Link href={`/${lang}/`} className="brand"><img src="/icon.svg" alt="" /><span>OpenOrbis</span> <small>PS4</small></Link>
        <Search lang={lang} t={t} />
        <select className="langs" value={lang} onChange={(e) => switchTo(e.target.value)} aria-label={t.language}>
          {LANGS.map((l) => <option key={l} value={l}>{LANG_NAMES[l]}</option>)}
        </select>
        <a className="repo" href="https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain" target="_blank" rel="noreferrer">GitHub <ExternalLink aria-hidden="true" /></a>
      </header>
      <nav className={`side ${menu ? 'open' : ''}`} aria-label={t.menu}>
        <p className="label">{t.tools}</p>
        <ul>{TOOLS.map(pageItem)}</ul>
        <p className="label">{t.reference}</p>
        <ul>{ref.map(pageItem)}</ul>
        <hr />
        {groups.map((g, i) => group(`g${i}`, g.title, at === i || (at < 0 && i === 0), g.items.map((p) => item(`/${lang}/docs/${p.slug}/`, p.title)), GROUP_ICONS[i]))}
      </nav>
      {menu && <button type="button" className="veil" aria-label={t.menu} onClick={() => setMenu(false)} />}
      <main id="content">{children}</main>
    </>
  );
}
