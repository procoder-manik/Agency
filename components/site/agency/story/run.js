/* Starts the story: the 3D stage and the scroll motion of the text. Everything is read from the page once and kept,
   so a scroll frame never has to measure anything. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createStage } from './stage';

gsap.registerPlugin(ScrollTrigger);

export async function run({ root, canvas, names, shots, still, onShot }) {
  const beats = [...root.querySelectorAll('[data-beat]')]; const panels = beats.map((b) => b.querySelector('[data-panel]')); const logo = root.querySelector('.hero-n'); const rail = root.querySelector('[data-rail]'); const marks = [...root.querySelectorAll('[data-mark]')];
  const small = window.innerWidth < 1024; const off = []; const listen = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
  const css = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'sans-serif';
  await document.fonts?.load(`600 33px ${css}`, 'Aa').catch(() => {});

  const m = { top: 0, vh: 1, vw: 1, stops: [0], hero: { x: 0, y: 0, w: 1 } };
  const measure = () => {
    m.vh = canvas.clientHeight || window.innerHeight; m.vw = canvas.clientWidth || window.innerWidth; const y = window.scrollY; m.top = root.getBoundingClientRect().top + y; m.end = m.top + root.offsetHeight;
    m.stops = [0, ...beats.map((b) => { const r = b.getBoundingClientRect(); return r.top + y - m.top + r.height / 2 - m.vh / 2; })];
    if (logo) { const box = logo.parentElement.getBoundingClientRect(); const w = logo.clientWidth || logo.getBoundingClientRect().width; const h = (w * 462) / 424; m.hero = { x: box.left + w / 2, y: box.top + y - m.top + h / 2, w }; }
    // the free part of the screen: beside the text on wide screens, above the tallest text on narrow ones
    if (window.innerWidth >= 1024) { const from = panels[0].getBoundingClientRect().left + 530; const x = Math.max(m.vw * 0.72, (from + m.vw - 64) / 2); m.box = { x, y: m.vh * 0.51, w: Math.min(m.vw * 0.46, 760, (x - from) * 2.1), h: m.vh * 0.72 }; }
    else { const top = 112; const foot = parseFloat(getComputedStyle(panels[0].closest('.bst-view')).paddingBottom) || 0; const end = Math.max(top + 130, m.vh - foot - Math.max(...panels.map((p) => p.offsetHeight))); m.box = { x: m.vw / 2, y: (top + end) / 2, w: Math.min(m.vw * 0.84, 560), h: Math.min(m.vh * 0.36, (end - top) * 1.08) }; }
  };
  measure();
  const where = () => {
    const y = window.scrollY - m.top; const s = m.stops; let i = 0; while (i < s.length - 2 && y > s[i + 1]) i += 1;
    const p = Math.max(0, Math.min(s.length - 1, i + (y - s[i]) / Math.max(1, s[i + 1] - s[i])));
    return { p, hero: { ...m.hero, y: m.hero.y - Math.max(0, y) }, box: m.box };
  };

  let stage = null;
  try { stage = await createStage({ canvas, names, font: css, shots, still, small, onShot }); } catch (e) { root.dataset.stage = 'off'; console.warn('The 3D stage did not start; the drawings stay.', e?.message); }
  const near = () => { const y = window.scrollY; return !document.hidden && y < m.end && y + m.vh > m.top; };
  if (stage) {
    stage.follow(where); root.dataset.stage = 'on'; const wake = () => stage.play(near()); wake();
    listen(window, 'scroll', wake, { passive: true }); listen(document, 'visibilitychange', wake);
    if (!still && window.matchMedia('(hover: hover)').matches) { listen(root, 'pointermove', (e) => { const r = canvas.getBoundingClientRect(); stage.pointer(e.clientX - r.left, e.clientY - r.top, true); }, { passive: true }); listen(root, 'pointerleave', () => stage.pointer(0, 0, false)); }
    off.push(() => stage.destroy());
  }
  const ro = new ResizeObserver(() => { measure(); stage?.resize(); stage?.play(near()); }); ro.observe(root); ro.observe(canvas); off.push(() => ro.disconnect());

  const ctx = gsap.context(() => {
    // the row of squares that shows where in the story you are
    beats.forEach((b, i) => ScrollTrigger.create({ trigger: b, start: 'top 55%', end: 'bottom 55%', onToggle: (t) => { if (!t.isActive) return; marks.forEach((x, k) => { x.classList.toggle('is-past', k < i); x.classList.toggle('is-now', k === i); if (k === i) x.setAttribute('aria-current', 'step'); else x.removeAttribute('aria-current'); }); root.style.setProperty('--glow', b.dataset.glow); } }));
    if (rail && beats.length) ScrollTrigger.create({ trigger: beats[0], start: 'top 60%', endTrigger: beats[beats.length - 1], end: 'bottom 60%', toggleClass: { targets: rail, className: 'is-on' } });
    if (still) return;
    if (stage && logo) { // the drawn logo hands over to the cubes behind it
      gsap.timeline({ scrollTrigger: { trigger: beats[0], start: 'top bottom', end: 'top 40%', scrub: true } }).to(logo, { opacity: 0, duration: 0.2, ease: 'none' }, 0.02).to(logo.parentElement.querySelector('p'), { opacity: 0, duration: 0.12, ease: 'none' }, 0).set({}, {}, 1);
    }
    beats.forEach((b, i) => {
      const panel = panels[i]; const words = b.querySelectorAll('.sw > span'); const rows = b.querySelectorAll('[data-row]'); const h = () => window.innerHeight; const last = i === beats.length - 1;
      // one unit is one screen of scrolling: the text is up from 0.95 to about 1.4
      const long = 1 + b.offsetHeight / h();
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } });
      tl.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.5)
        .fromTo(words, { yPercent: 115, rotation: 5 }, { yPercent: 0, rotation: 0, duration: 0.2, ease: 'power3.out', stagger: { amount: 0.16 } }, 0.52)
        .fromTo(rows, { y: () => h() * 0.1, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out', stagger: { amount: 0.18 } }, 0.6);
      if (!last) tl.to(panel, { opacity: 0, y: () => h() * -0.12, duration: 0.3, ease: 'power1.in' }, long - 0.95);
      tl.set({}, {}, long);
    });
  }, root);
  off.push(() => ctx.revert());
  return () => { off.reverse().forEach((f) => f()); delete root.dataset.stage; };
}
