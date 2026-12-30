'use client';
import { useLayoutEffect, useRef } from 'react';

/* The highlight behind the chosen button of a group. It slides over from the button that had it last. id: one name per group. */
const left = new Map();
export default function SlidePill({ id, className }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current; const x = el.parentElement.offsetLeft; const w = el.offsetWidth; const was = left.get(id);
    if (was && performance.now() - was.t < 80 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ transform: `translateX(${was.x - x}px)`, width: `${was.w}px` }, { transform: 'none', width: `${w}px` }], { duration: 450, easing: 'cubic-bezier(.3,1.25,.5,1)' });
    return () => { left.set(id, { x, w, t: performance.now() }); };
  }, [id]);
  return <span ref={ref} aria-hidden="true" className={className} />;
}
