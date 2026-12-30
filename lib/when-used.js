/* Runs fn once, at the first sign of a visitor: the mouse moves, the page scrolls, a key or a touch. Heavy extras start here,
   so the first view never waits for them. On a computer they also start by themselves some seconds after the page has loaded. Returns a cancel function. */
const SIGNS = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'wheel', 'keydown'];
export function whenUsed(fn) {
  let timer = 0; let done = false;
  const stop = () => { done = true; clearTimeout(timer); SIGNS.forEach((e) => window.removeEventListener(e, go)); window.removeEventListener('load', later); };
  function go() { if (done) return; stop(); fn(); }
  function later() { if (window.scrollY > 10) go(); else if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) timer = setTimeout(go, 9000); }
  SIGNS.forEach((e) => window.addEventListener(e, go, { passive: true }));
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  return stop;
}
