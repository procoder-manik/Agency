'use client';
import { useEffect, useRef } from 'react';

/* The edge between two sections: squares in this section's colour climb into the one above while the visitor scrolls.
   Put it first inside a section that is "relative". Drawn only while it is on screen and the page moves. */
export default function PixelEdge() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; const g = cv.getContext('2d'); if (!g) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; let raf = 0; let on = false; let shown = -1;
    const rnd = (n) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
    const draw = () => {
      raf = 0; const w = cv.clientWidth; const h = cv.clientHeight; if (!w) return;
      const y = cv.getBoundingClientRect().bottom / window.innerHeight; const p = still ? 0.6 : Math.max(0, Math.min(1, (1.02 - y) / 0.75)); if (Math.abs(p - shown) < 0.002 && cv.width) return; shown = p;
      const dpr = Math.min(2, window.devicePixelRatio || 1); if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); } g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      g.fillStyle = getComputedStyle(cv).color; const rows = 5; const cell = h / rows; const cols = Math.ceil(w / cell);
      for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
        const n = r * 97 + c; const from = r * 0.13 + rnd(n) * 0.5; const s = Math.max(0, Math.min(1, (p * (1.55 - r * 0.17) - from) / 0.3)); if (!s) continue;
        const size = cell * (r === 0 ? 0.35 + 0.75 * s : 0.86 * s); g.fillRect(c * cell + (cell - size) / 2, h - (r + 1) * cell + (r === 0 ? cell - size : (cell - size) / 2), size, size + (r === 0 ? 1 : 0));
      }
    };
    const ask = () => { if (on && !raf) raf = requestAnimationFrame(draw); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; shown = -1; ask(); }, { rootMargin: '80px' }); io.observe(cv);
    window.addEventListener('scroll', ask, { passive: true }); const again = () => { shown = -1; ask(); }; window.addEventListener('resize', again);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', again); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="px-edge" />;
}
