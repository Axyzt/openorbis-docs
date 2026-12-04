import FilterTable from '@/components/FilterTable';
import { json } from '@/lib/data';

export const metadata = { title: 'Codes d’erreur' };

export default function Page() {
  return (
    <div className="reading single"><article className="glass">
      <h1>Codes d’erreur</h1>
      <p className="lead">Les constantes de orbis/_types/errors.h. Cherche par nom ou par valeur hexadécimale.</p>
      <FilterTable columns={['Constante', 'Valeur']} rows={json('errors').map((e) => [e.name, e.code])} placeholder="0x80020002, ENOENT…" />
    </article></div>
  );
}
