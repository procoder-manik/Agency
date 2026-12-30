'use client';
import { useEffect } from 'react';
import { whenUsed } from '@/lib/when-used';

/* Fetches the scroll motion of the home page when the visitor starts to use it. Smooth scrolling is for a mouse on a large screen only. */
export default function HomeMotion() {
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
