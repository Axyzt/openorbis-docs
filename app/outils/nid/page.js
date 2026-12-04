import Link from 'next/link';
import NidTool from '@/components/NidTool';

export const metadata = { title: 'Calculateur de NID' };

export default function Page() {
  return (
    <div className="reading single"><article className="glass">
      <h1>Calculateur de NID</h1>
      <p className="lead">Même algorithme que create-fself, exécuté dans ton navigateur. <Link href="/docs/dynlib-nid/">Comment ça marche</Link></p>
      <NidTool />
    </article></div>
  );
}
