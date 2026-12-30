'use client';
import { useEffect, useRef } from 'react';
import { whenUsed } from '@/lib/when-used';

/* The canvas behind the hero and the story. The 3D and the scroll motion are fetched when the visitor starts to use the page,
   so they never slow down the first view. */
export default function StoryEngine({ names, shots }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; const root = canvas.closest('[data-story]'); const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const net = navigator.connection;
    let stop = null; let gone = false;
    const begin = async () => {
      if (net?.saveData) return;
      try {
        const { run } = await import('./story/run'); if (gone) return;
        const end = await run({ root, canvas, names, shots, still, onShot: (i) => { const a = root.querySelector('[data-shot]'); const s = shots[i]; if (a && s) { a.textContent = s.title; a.setAttribute('href', `/portfolio/${s.slug}`); } } });
        if (gone) end(); else stop = end;
      } catch (e) { console.warn('Story motion is off:', e?.message); }
    };
    const clean = whenUsed(begin);
    return () => { gone = true; clean(); stop?.(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} className="bst-canvas" aria-hidden="true" />;
}
