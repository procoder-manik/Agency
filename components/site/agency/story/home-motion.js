/* Scroll motion for the rest of the home page. Nothing is hidden before this has loaded, and only things still below the screen are,
   so a slow connection simply shows the page without it. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// never 'all': the colours of a row or card live in its own style attribute
const DONE = 'opacity,transform,transition';

export function start(main) {
  const all = (q) => gsap.utils.toArray(q, main).filter((el) => !el.closest('[data-story]')); const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.95; const off = [];
  const wide = window.matchMedia('(min-width: 1024px)').matches; const calm = (els) => gsap.set(els, { transition: 'none' });
  const ctx = gsap.context(() => {
    // headings rise word by word
    all('h2').filter(below).forEach((h) => {
      const words = h.querySelectorAll('.sw > span'); const to = { trigger: h, start: 'top 88%', once: true };
      if (words.length) { calm(words); gsap.from(words, { yPercent: 115, rotation: 5, duration: 0.9, ease: 'power4.out', stagger: 0.05, scrollTrigger: to }); }
      else if (!h.classList.contains('sr-only')) { calm(h); gsap.from(h, { y: 44, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: DONE, scrollTrigger: to }); }
    });
    // rows and lists follow each other in
    const line = (q, from, each = 0.07) => all(q).filter(below).forEach((box) => { const kids = [...box.children]; calm(kids); gsap.from(kids, { opacity: 0, duration: 0.8, ease: 'power3.out', stagger: each, clearProps: DONE, ...from, scrollTrigger: { trigger: box, start: 'top 84%', once: true } }); });
    // the names only: their row must stay unmoved, the open panel is placed by the list around it
    all('#services > .shell > ul').filter(below).forEach((ul) => { const names = ul.querySelectorAll(':scope > li > button'); const panel = ul.querySelectorAll(':scope > li > div:not([hidden])'); calm([...names, ...panel]); const to = { trigger: ul, start: 'top 84%', once: true };
      gsap.from(names, { x: -46, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, clearProps: DONE, scrollTrigger: to }); gsap.from(panel, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', clearProps: DONE, scrollTrigger: to }); });
    line('#about dl', { x: 40 }, 0.12); line('#your-plan fieldset', { x: -36 }); line('#faq .shell > div:last-child', { y: 28 }, 0.05); line('#blog .grid', { y: 60 }, 0.12);
    all('.bp-card, .st-frame').filter(below).forEach((el) => { calm(el); gsap.from(el, { y: 70, rotationX: wide ? -14 : 0, transformPerspective: 1400, transformOrigin: '50% 100%', opacity: 0, duration: 1.1, ease: 'power3.out', clearProps: DONE, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); });
    // projects open like a shutter; wide and narrow ones pass each other slowly
    all('#work article').forEach((el, i) => {
      const pic = el.querySelector('a'); if (below(el)) gsap.fromTo(pic, { clipPath: 'inset(18% 8% 0% 8% round 14px)', scale: 1.06 }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', scale: 1, duration: 1.2, ease: 'power3.out', clearProps: 'clipPath,scale,transform', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      if (wide) gsap.fromTo(el, { y: i % 2 ? 56 : 0 }, { y: i % 2 ? -36 : 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    // the wall of sites tips up from the floor
    const plane = main.querySelector('.wall-plane');
    if (plane) gsap.fromTo(plane, { xPercent: 0, yPercent: -30, y: 0, rotation: -7, rotationX: 46, scale: 1.12, transformPerspective: 1500 }, { yPercent: -52, y: 0, rotation: -7, rotationX: 0, scale: 1, transformPerspective: 1500, ease: 'none', scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'center 52%', scrub: 0.5 } });
    // platform names lean with the speed of the scroll
    const plat = main.querySelector('.plat');
    if (plat) { const lean = gsap.quickTo(plat.parentElement, 'skewX', { duration: 0.5, ease: 'power3.out' }); ScrollTrigger.create({ trigger: plat, start: 'top bottom', end: 'bottom top', onUpdate: (t) => { lean(gsap.utils.clamp(-9, 9, t.getVelocity() / -260)); clearTimeout(plat.t); plat.t = setTimeout(() => lean(0), 120); }, onToggle: (t) => !t.isActive && lean(0) }); }
  }, main);
  off.push(() => ctx.revert());
  // sections change height when pictures and panels arrive
  let wait = 0; let tall = document.body.offsetHeight; const ro = new ResizeObserver(() => { const h = document.body.offsetHeight; if (Math.abs(h - tall) < 2) return; tall = h; clearTimeout(wait); wait = setTimeout(() => ScrollTrigger.refresh(), 200); }); ro.observe(document.body); off.push(() => { ro.disconnect(); clearTimeout(wait); });
  return () => off.forEach((f) => f());
}

/* Smooth wheel scrolling, for a mouse on a large screen only. Touch screens and trackpads keep their own feel. */
export async function glide() {
  const { default: Lenis } = await import('lenis');
  const lenis = new Lenis({ lerp: 0.13, wheelMultiplier: 1, allowNestedScroll: true, anchors: { offset: 0 } });
  lenis.on('scroll', ScrollTrigger.update); const tick = (t) => lenis.raf(t * 1000); gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
}
