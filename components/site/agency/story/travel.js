/* One set of cubes for a whole page. It starts as the shape at the top, flies to the next marked place when that comes into view,
   and ends as the agency's mark at the bottom. Places are the elements with data-cube="shape" (CubeBox.jsx). */
import { createStage } from './stage';

export async function travel({ canvas, places, shots = [], onShot }) {
  const small = window.innerWidth < 1024; const css = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'sans-serif';
  await document.fonts?.load(`600 33px ${css}`, 'Aa?$').catch(() => {});
  const names = ['field', ...places.map((el) => el.dataset.cube)]; const off = []; const listen = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
  let at = []; let vh = 1;
  const measure = () => { vh = window.innerHeight; at = places.map((el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; }); };
  measure();
  const start = performance.now(); let first = true; let last = 0;
  const seen = (b) => b.y - b.h * 0.42 < vh && b.y + b.h * 0.42 > 0;
  // the place nearest to the middle of the screen
  const nearest = () => { const mid = vh * 0.5; let best = -1; at.forEach((b, i) => { if (seen(b) && b.w > 40 && (best < 0 || Math.abs(b.y - mid) < Math.abs(at[best].y - mid))) best = i; }); return best; };
  const burst = seen(at[0] || { y: -1e4, h: 0 }) && window.scrollY < vh * 0.3; // the first shape comes apart and builds itself once
  const where = () => {
    measure(); const i = nearest(); const show = i >= 0; if (show) last = i;
    const boxes = [at[0], ...at]; let p = last + 1; const age = performance.now() - start;
    if (burst && last === 0 && age < 1500) p = age < 620 ? 0.42 : 1;
    else if (show) { const gone = Math.max(0, Math.min(1, (vh * 0.24 - boxes[p].y) / (vh * 0.3))); if (last < at.length - 1) p += gone * 0.45; else if (last === 0) p -= gone * 0.5; } // leaving the screen: the cubes loosen
    const now = first && burst; first = false;
    return { p, boxes, show, now };
  };
  const stage = await createStage({ canvas, names, font: css, shots, small, onShot }); stage.follow(where);
  const fit = () => { measure(); stage.resize(); };
  let quiet = 0;
  const wake = () => { clearTimeout(quiet); if (document.hidden) { stage.play(false); return; } measure(); if (nearest() >= 0) { canvas.style.visibility = ''; stage.play(true); } else quiet = setTimeout(() => { stage.play(false); canvas.style.visibility = 'hidden'; }, 450); };
  wake(); listen(window, 'scroll', wake, { passive: true }); listen(document, 'visibilitychange', wake);
  if (window.matchMedia('(hover: hover)').matches) { listen(window, 'pointermove', (e) => stage.pointer(e.clientX, e.clientY, true), { passive: true }); listen(document.documentElement, 'pointerleave', () => stage.pointer(0, 0, false)); }
  let t = 0; const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { fit(); wake(); }, 60); }); ro.observe(document.body); ro.observe(canvas); off.push(() => { clearTimeout(t); ro.disconnect(); });
  return () => { clearTimeout(quiet); off.forEach((f) => f()); stage.destroy(); };
}
