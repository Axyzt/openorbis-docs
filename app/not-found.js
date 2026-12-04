import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="reading single"><article className="glass">
      <h1>Page introuvable</h1>
      <p>Cette adresse ne mène à rien. Utilise la recherche (Ctrl K) ou <Link href="/">reviens à l’accueil</Link>.</p>
    </article></div>
  );
}
