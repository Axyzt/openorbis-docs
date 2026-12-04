import FilterTable from '@/components/FilterTable';
import { json } from '@/lib/data';

export const metadata = { title: 'Identifiants sysmodule' };

export default function Page() {
  return (
    <div className="reading single"><article className="glass">
      <h1>Identifiants sysmodule</h1>
      <p className="lead">Les valeurs de orbis/_types/sysmodule.h. Les noms contenant INTERNAL vont avec sceSysmoduleLoadModuleInternal.</p>
      <FilterTable columns={['Constante', 'Identifiant', 'Bibliothèque']} rows={json('sysmodules').map((m) => [m.name, m.id, m.lib])} placeholder="FREETYPE, 0x008A…" />
    </article></div>
  );
}
