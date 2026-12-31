'use client';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const COLORS = ['0,207,255', '75,91,255', '139,69,255', '224,75,255'];

/* The logo's loose pixels, spread over a dark panel. They gather towards one corner, breathe slowly,
   and light up around the pointer. Pauses off screen; with reduced motion it is a still pattern. */
export default function PixelField({ className, from = 'right', cell = 34, density = 0.5 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; const host = cv?.parentElement; const ctx = cv?.getContext('2d'); if (!ctx) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const gap = window.matchMedia('(hover: hover)').matches ? 32 : 60; // a slow glow needs fewer frames on phones
    let cells = []; let cols = 0; let raf = 0; let on = false; let last = 0; let start = 0; let near = false;
    const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    const build = () => {
      const w = cv.clientWidth; const h = cv.clientHeight; const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / cell); const rows = Math.ceil(h / cell); cells = [];
      for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) {
        const n = y * cols + x; const fx = from === 'left' ? 1 - x / cols : x / cols; const fy = 1 - y / rows;
        const pull = Math.max(0, fx * 0.75 + fy * 0.45 - 0.45); // thicker towards the top corner
        cells.push({ x, y, base: rnd(n) < pull * density ? 0.1 + rnd(n + 9) * 0.5 : 0, c: COLORS[Math.min(3, Math.floor((fx * 0.8 + rnd(n + 5) * 0.4) * 4))], p: rnd(n + 3) * 6.28, e: 0, d: (1 - fx) * 500 + (1 - fy) * 500 });
      }
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
      const age = t - start;
      for (const k of cells) {
        const seen = still ? 1 : Math.max(0, Math.min(1, (age - k.d) / 500));
        const a = Math.min(1, (k.base ? k.base * (still ? 0.8 : 0.65 + 0.35 * Math.sin(t / 1400 + k.p)) * seen : 0) + k.e);
        if (k.e > 0.01) k.e *= 0.94; else k.e = 0;
        if (a < 0.02) continue;
        const s = (cell - 6) * (0.55 + 0.45 * Math.min(1, a * 1.6)); const o = (cell - s) / 2;
        ctx.fillStyle = `rgba(${k.c},${a.toFixed(3)})`; ctx.fillRect(k.x * cell + o, k.y * cell + o, s, s);
      }
    };
    const loop = (t) => { if (!on) return; raf = requestAnimationFrame(loop); if (t - last < gap) return; last = t; if (!start) start = t; draw(t); };
    const move = (e) => {
      const r = cv.getBoundingClientRect(); const cx = Math.floor((e.clientX - r.left) / cell); const cy = Math.floor((e.clientY - r.top) / cell);
      for (let y = cy - 2; y <= cy + 2; y += 1) for (let x = cx - 2; x <= cx + 2; x += 1) {
        const k = x >= 0 && x < cols ? cells[y * cols + x] : null; if (!k) continue;
        const d = Math.hypot(x - cx, y - cy); if (d < 2.4) k.e = Math.max(k.e, 0.75 - d * 0.28 - Math.random() * 0.15);
      }
    };
    build(); if (still) draw(1e6);
    const ro = new ResizeObserver(() => { build(); if (still) draw(1e6); }); ro.observe(cv);
    let open = gap === 32 || document.readyState === 'complete'; let wait = 0; // on phones the squares light up once the page has opened
    const go = () => { on = near && open && !still; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop); };
    const ready = () => { wait = setTimeout(() => { open = true; go(); }, 500); }; if (!open) window.addEventListener('load', ready);
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; go(); }); io.observe(cv);
    if (!still && window.matchMedia('(hover: hover)').matches) host.addEventListener('pointermove', move, { passive: true });
    return () => { on = false; clearTimeout(wait); window.removeEventListener('load', ready); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', move); };
  }, [cell, density, from]);
  return <canvas ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />;
}
