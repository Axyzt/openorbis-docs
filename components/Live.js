'use client';
import { useEffect, useState } from 'react';

// Tuile vivante : fait défiler des valeurs réelles, à la manière de Windows Phone.
export default function Live({ items, delay = 0, every = 3200 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer;
    const start = setTimeout(() => { timer = setInterval(() => setI((n) => (n + 1) % items.length), every); }, delay);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [items.length, delay, every]);
  return <span className="live" key={i} aria-hidden="true">{items[i]}</span>;
}
