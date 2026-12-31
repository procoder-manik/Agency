'use client';
import { useEffect } from 'react';
import { whenUsed } from '@/lib/when-used';

/* Fetches the scroll motion of the home page when the visitor starts to use it. Smooth scrolling is for a mouse on a large screen only. */
export default function HomeMotion() {
  // First visit on a phone or tablet: the sections below the story are laid out one by one in spare moments (globals.css, data-fresh and data-in).
  // The first touch or scroll finishes the rest at once, so places on the page never shift under the visitor.
  useEffect(() => {
    const root = document.documentElement; const list = [...document.querySelectorAll('.bst ~ section')]; const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60)); let timer = 0;
    const all = () => { clearTimeout(timer); list.length = 0; delete root.dataset.fresh; };
    const next = () => { const s = list.shift(); if (!s) { all(); return; } s.setAttribute('data-in', ''); idle(next); };
    const begin = () => { timer = setTimeout(next, 1200); };
    if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin);
    const cancel = whenUsed(all);
    return () => { cancel(); all(); window.removeEventListener('load', begin); };
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined;
    const main = document.getElementById('main'); const mouse = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches; const stops = []; let gone = false;
    const cancel = whenUsed(async () => {
      try { const m = await import('./story/home-motion'); if (gone) return; stops.push(m.start(main)); if (mouse) { const end = await m.glide(); if (gone) end(); else stops.push(end); } } catch (e) { console.warn('Scroll motion is off:', e?.message); }
    });
    return () => { gone = true; cancel(); stops.forEach((f) => f()); };
  }, []);
  return null;
}
