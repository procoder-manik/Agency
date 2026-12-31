'use client';
import { useEffect } from 'react';
import { whenUsed } from '@/lib/when-used';

/* Fetches the scroll motion of the home page when the visitor starts to use it. Smooth scrolling is for a mouse on a large screen only. */
export default function HomeMotion() {
  // On phones and tablets the sections below the story are laid out in spare moments after the page has opened (see globals.css, data-in)
  useEffect(() => {
    const list = [...document.querySelectorAll('.bst ~ section')]; const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60)); let timer = 0; let gone = false;
    const next = () => { if (gone || !list.length) return; list.shift().setAttribute('data-in', ''); idle(next); };
    const all = () => list.splice(0).forEach((s) => s.setAttribute('data-in', '')); // a jump inside the page needs the true heights at once
    const jump = (e) => { if (e.target.closest?.('a[href*="#"]')) all(); };
    const begin = () => { timer = setTimeout(next, 1200); };
    if (window.location.hash) all(); else if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin);
    document.addEventListener('pointerdown', jump, { passive: true });
    return () => { gone = true; clearTimeout(timer); window.removeEventListener('load', begin); document.removeEventListener('pointerdown', jump); };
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
