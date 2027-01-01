'use client';
import { useEffect } from 'react';

/* Watches for a mouse on a picture card and hands its picture to the 3D tiles (story/tiles.js), which are fetched the first time. */
/* What under the mouse can break into squares: a card's frame, or any picture large enough to be worth it. */
const find = (t) => {
  const framed = t.closest?.('[data-tiles]') || t.closest?.('.group')?.querySelector('[data-tiles]');
  if (framed) return framed;
  if (t.tagName !== 'IMG' || t.offsetWidth < 220 || t.offsetHeight < 140 || /\.svg(\?|$)|\/(cubes|brand)\//.test(t.currentSrc || t.src)) return null;
  return t.closest('header, footer, .wall, [role="dialog"], [data-no-tiles]') ? null : t;
};

export default function TileHover() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined;
    let tiles = null; let asked = false; let off = false; let now = null; let raf = 0; let e = null;
    const move = (ev) => {
      e = ev; if (off || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; const node = find(e.target);
        if (node !== now) { now = node; if (!node) { tiles?.leave(); return; } if (!tiles && !asked) { asked = true; import('./story/tiles').then((m) => { tiles = m.createTiles(); if (now) tiles.over(now, e).catch(() => {}); }).catch(() => { off = true; }); } }
        if (node && tiles) tiles.over(node, e).catch(() => {});
      });
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { off = true; cancelAnimationFrame(raf); document.removeEventListener('pointermove', move); tiles?.leave(); };
  }, []);
  return null;
}
