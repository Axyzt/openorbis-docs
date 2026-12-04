// Rend les `passages` d'une fiche en <code>.
export default function Inline({ text }) {
  return String(text || '').split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}
