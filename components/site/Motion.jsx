'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Site-wide motion for the public pages:
   - endless drawings and sliding rows rest while they are off screen
   - pointer spotlight on cards and magnetic primary buttons (mouse only)
   - the progress line */
const ENDLESS = '.wall, .plat, .va-on, .n-window';

export default function Motion() {
  const path = usePathname();

  // Things that never stop moving cost work on every frame, so they only run in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((list) => list.forEach((e) => e.target.toggleAttribute('data-rest', !e.isIntersecting)), { rootMargin: '120px' });
    const t = setTimeout(() => document.querySelectorAll(ENDLESS).forEach((el) => io.observe(el)), 0);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [path]);

  // Pointer effects and scroll values (set up once)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let raf = 0; let lastBtn = null;

    const onMove = (e) => {
      const card = e.target.closest?.('.card, .tex, .pcard');
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', `${e.clientX - r.left}px`); card.style.setProperty('--my', `${e.clientY - r.top}px`); }
      const pb = e.target.closest?.('.btn-primary');
      if (pb) { const r = pb.getBoundingClientRect(); pb.style.setProperty('--bx', `${e.clientX - r.left}px`); pb.style.setProperty('--by', `${e.clientY - r.top}px`); }
      if (reduce) return;
      const btn = e.target.closest?.('.btn-primary');
      if (lastBtn && lastBtn !== btn) { lastBtn.style.setProperty('--tx', '0px'); lastBtn.style.setProperty('--ty', '0px'); lastBtn = null; }
      if (btn && !btn.disabled) {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / r.width; const y = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.setProperty('--tx', `${(x * 8).toFixed(1)}px`); btn.style.setProperty('--ty', `${(y * 6).toFixed(1)}px`); lastBtn = btn;
      }
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY; const max = document.documentElement.scrollHeight - window.innerHeight;
        // set on the bars themselves: on the root every element would have to be styled again
        document.querySelectorAll('.scroll-line').forEach((el) => el.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : '0'));
      });
    };
    if (fine) document.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { document.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return <div className="scroll-line no-print" aria-hidden="true" />;
}
