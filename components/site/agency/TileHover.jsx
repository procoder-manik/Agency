'use client';
import { useEffect } from 'react';

/* Watches for a mouse on a picture card and hands its picture to the 3D tiles (story/tiles.js), which are fetched the first time. */
export default function TileHover() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined;
    let tiles = null; let asked = false; let off = false; let now = null; let raf = 0; let e = null;
    const move = (ev) => {
      e = ev; if (off || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; const node = e.target.closest?.('.group')?.querySelector('[data-tiles]') || null;
        if (node !== now) { now = node; if (!node) { tiles?.leave(); return; } if (!tiles && !asked) { asked = true; import('./story/tiles').then((m) => { tiles = m.createTiles(); if (now) tiles.over(now, e).catch(() => {}); }).catch(() => { off = true; }); } }
        if (node && tiles) tiles.over(node, e).catch(() => {});
      });
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { off = true; cancelAnimationFrame(raf); document.removeEventListener('pointermove', move); tiles?.leave(); };
  }, []);
  return null;
}
