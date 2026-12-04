import { LANGS, LANG_NAMES } from '@/lib/i18n';

// Redirection selon la langue du navigateur ; les liens servent sans JavaScript.
const redirect = `var l=(navigator.language||'en').slice(0,2);try{l=localStorage.getItem('lang')||l}catch(e){}if(${JSON.stringify(LANGS)}.indexOf(l)<0)l='en';location.replace('/'+l+'/')`;

export default function Page() {
  return (
    <main className="langpick">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <h1>OpenOrbis docs</h1>
      <ul>{LANGS.map((l) => <li key={l}><a href={`/${l}/`} lang={l}>{LANG_NAMES[l]}</a></li>)}</ul>
    </main>
  );
}
