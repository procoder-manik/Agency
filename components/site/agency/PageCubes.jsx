'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { whenUsed } from '@/lib/when-used';

/* The live cubes of an inner page: one canvas over the window that carries the shape from place to place (story/travel.js).
   Fetched when the visitor starts to use the page. With reduced motion, data saving or no 3D the still pictures stay. */
export default function PageCubes() {
  const ref = useRef(null); const path = usePathname();
  useEffect(() => {
    const canvas = ref.current; const root = document.documentElement; let stop = null; let gone = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined;
    const clean = whenUsed(async () => {
      const places = [...document.querySelectorAll('#main [data-cube]')].filter((el) => el.offsetParent); if (!places.length || document.querySelector('[data-story]')) return;
      let shots = []; try { shots = JSON.parse(document.querySelector('[data-cube-shots]')?.dataset.cubeShots || '[]'); } catch {}
      try {
        const { travel } = await import('./story/travel'); if (gone) return;
        const end = await travel({ canvas, places, shots }); if (gone) { end(); return; } stop = end; root.dataset.cubes = 'on';
      } catch (e) { console.warn('The 3D shapes stay still:', e?.message); }
    });
    return () => { gone = true; clean(); stop?.(); delete root.dataset.cubes; };
  }, [path]);
  return <canvas key={path} ref={ref} className="cubes" aria-hidden="true" />;
}
