/* The things the pixels build, one after another. Every shape is a list of small cubes: place, size, colour, how lit it is
   and what it does while it waits. They are drawn here in code, so there are no 3D files to download.
   Units: a shape is about 10 wide and 8.6 high, centred on 0. */

export const COUNT = 1500;
export const STILL = 0; const DRIFT = 1; const PHOTO = 2; const WAVE = 3; const EMIT = 4; const DOT = 5; const ORBIT = 6; const SPARK = 7;
export const ROWS = 3; // numbers per cube: [x y z size] [r g b light] [kind a b glow]

const CYAN = '#00CFFF'; const BLUE = '#2B6BFF'; const INDIGO = '#4B5BFF'; const VIOLET = '#8B45FF'; const PINK = '#E04BFF'; const WHITE = '#FFFFFF'; const NIGHT = '#2A1A6B';

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const ramp = (stops, t) => { const n = stops.length - 1; const x = Math.max(0, Math.min(0.9999, t)) * n; const i = Math.floor(x); return mix(rgb(stops[i]), rgb(stops[i + 1]), x - i); };
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* A block of cells. set() fills one; done() keeps the ones that can be seen, works out how much light reaches each, and centres the block. */
function block() {
  const cells = new Map(); const key = (x, y, z) => (x + 200) * 1e6 + (y + 200) * 1e3 + (z + 200);
  const has = (x, y, z) => cells.has(key(x, y, z));
  const set = (x, y, z, color, more) => { cells.set(key(x, y, z), { x, y, z, c: Array.isArray(color) ? color : rgb(color), kind: STILL, a: 0, b: 0, glow: 0, k: 1, ...more }); };
  const del = (x, y, z) => cells.delete(key(x, y, z));
  const RAYS = [[-1, 2, 1], [-1, 1, 2], [0, 2, 1], [-2, 2, 1], [0, 1, 1], [1, 2, 2], [0, 0, 1], [-1, 0, 1]];
  const done = (pitch, { ox = 0, oy = 0, oz = 0, view } = {}) => { // view: keep only what is seen from the front, the top and the right
    const out = [];
    for (const v of cells.values()) {
      const { x, y, z } = v;
      if (has(x + 1, y, z) && has(x - 1, y, z) && has(x, y + 1, z) && has(x, y - 1, z) && has(x, y, z + 1)) continue; // buried
      if (view && has(x, y, z + 1) && has(x, y + 1, z) && has(x + 1, y, z)) continue;
      let open = 0;
      for (const [dx, dy, dz] of RAYS) { let free = 1; for (let s = 1; s < 8; s += 1) if (has(x + dx * s, y + dy * s, z + dz * s)) { free = (s - 1) / 8; break; } open += free; }
      out.push({ x: x * pitch + ox, y: y * pitch + oy, z: z * pitch + oz, s: pitch * 0.965 * v.k, c: v.c, light: 0.25 + 0.75 * (open / RAYS.length), kind: v.kind, a: v.a, b: v.b, glow: v.glow });
    }
    return out;
  };
  return { set, has, del, done, cells };
}

/* Turns a drawing into cells: draw() paints on a canvas in cell units, every covered cell keeps the colour under it. */
function raster(w, h, draw) {
  const q = 8; const cv = document.createElement('canvas'); cv.width = w * q; cv.height = h * q;
  const g = cv.getContext('2d', { willReadFrequently: true }); g.scale(q, q); draw(g);
  const px = g.getImageData(0, 0, w * q, h * q).data; const out = [];
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
    let a = 0; const c = [0, 0, 0];
    for (let j = 1; j < q; j += 2) for (let i = 1; i < q; i += 2) { const o = ((y * q + j) * w * q + x * q + i) * 4; const al = px[o + 3] / 255; a += al; c[0] += px[o] * al; c[1] += px[o + 1] * al; c[2] += px[o + 2] * al; }
    if (a / 16 > 0.5) out.push([x, h - 1 - y, c.map((v) => v / a / 255)]);
  }
  return out;
}

/* Loose cubes that float around a shape. area: [x0, x1, y0, y1, z0, z1]. */
function dust(n, seed, area, { min = 0.07, max = 0.24, dim = 0.55, big = 0, glow = 0.12 } = {}) {
  const r = rng(seed); const out = [];
  for (let i = 0; i < n; i += 1) {
    const t = r(); const p = [0, 2, 4].map((k) => area[k] + r() * (area[k + 1] - area[k])); const large = r() < big;
    out.push({ x: p[0], y: p[1], z: p[2], s: large ? max * (1.2 + r() * 1.6) : min + r() * (max - min), c: mix(rgb(NIGHT), ramp([CYAN, INDIGO, VIOLET, PINK], t), dim + r() * (1 - dim)), light: 0.95, kind: DRIFT, a: r() * 6.28, b: 0.4 + r(), glow });
  }
  return out;
}

/* ---------- The agency mark, cut from the same outlines as the logo. The first and the last shape. ---------- */
export const MARK_BOX = [44, 30, 424, 462]; // the logo's viewBox
function mark() {
  const W = 42; const u = MARK_BOX[2] / W; const H = Math.round(MARK_BOX[3] / u); const b = block();
  const fill = (g, a, z, stops) => { const l = g.createLinearGradient(...a, ...z); stops.forEach((c, i) => l.addColorStop(i / (stops.length - 1), c)); g.fillStyle = l; };
  const layer = (paint) => raster(W, H, (g) => { g.scale(1 / u, 1 / u); g.translate(-MARK_BOX[0], -MARK_BOX[1]); paint(g); });
  const parts = [
    [layer((g) => { fill(g, [50, 150], [90, 470], [CYAN, '#0A6BFF']); g.fill(new Path2D('M50 150 L148 258 V428 A49 49 0 0 1 50 428Z')); }), 0],
    [layer((g) => { fill(g, [303, 140], [422, 384], ['#7A3DFF', PINK]); g.fill(new Path2D('M303 140H388V185H422V384L303 252Z')); }), 0],
    [layer((g) => { fill(g, [66, 90], [408, 460], [CYAN, INDIGO, '#C13BFF']); g.fill(new Path2D('M66 173 A57 57 0 0 1 150 96 L408 381 A58 58 0 0 1 323 460Z')); }), 1],
    [layer((g) => { [[303, 85, 27, '#5B55FF'], [354, 36, 25, '#6E50FF'], [354, 81, 38, '#8B45FF'], [408, 47, 38, '#C850FF'], [414, 114, 46, '#B045FF']].forEach(([x, y, s, c]) => { g.fillStyle = c; g.fillRect(x, y, s, s); }); }), 1],
  ];
  for (const [cells, z] of parts) for (const [x, y, c] of cells) { b.set(x, y, z + 1, c); b.set(x, y, z, c.map((v) => v * 0.7)); }
  const pitch = 8.4 / W; return { cubes: b.done(pitch, { ox: -4.2 + pitch / 2, oy: (-H * pitch) / 2 + pitch / 2 }), width: 8.4 };
}

/* ---------- Day one: one bright square, and the crowd around it ---------- */
function field() {
  const r = rng(11); const out = [{ x: 0, y: 0, z: 1.5, s: 1.7, c: rgb(CYAN), light: 1, kind: SPARK, a: 0, b: 0, glow: 0.35 }];
  for (let y = -10; y <= 10; y += 1) for (let x = -19; x <= 17; x += 1) {
    if (Math.hypot(x, y) < 2.6 || r() < (x < -6 ? 0.62 : 0.24)) continue;
    out.push({ x: x * 0.95 + (r() - 0.5) * 0.25, y: y * 0.95 + (r() - 0.5) * 0.25, z: -3.5 - r() * 5, s: 0.12 + r() * 0.3, c: mix(rgb(NIGHT), rgb(r() < 0.5 ? INDIGO : VIOLET), r() * (x < -6 ? 0.35 : 0.8)), light: 0.75, kind: DRIFT, a: r() * 6.28, b: 0.3 + r() * 0.5, glow: 0 });
  }
  return { cubes: out };
}

/* ---------- Brand identity: type and colour ---------- */
function letters(font) {
  const W = 46; const H = 27; const b = block();
  const cells = raster(W, H, (g) => { g.fillStyle = '#fff'; g.font = `600 33px ${font}`; g.textBaseline = 'alphabetic'; const w = g.measureText('Aa').width; g.save(); g.translate(1, 25.5); g.scale((W - 6) / w, 1); g.fillText('Aa', 0, 0); g.restore(); });
  for (const [x, y] of cells) { const c = mix(rgb(WHITE), rgb('#CFC2FF'), y < 10 ? (10 - y) / 14 : 0); for (let z = 0; z < 3; z += 1) b.set(x, y, z, z === 2 ? c : rgb(VIOLET)); }
  for (let x = 0; x < 3; x += 1) for (let y = 0; y < 3; y += 1) for (let z = 0; z < 4; z += 1) b.set(W - 4 + x, 1 + y, z, CYAN, { glow: 0.2 }); // the full stop
  [CYAN, INDIGO, VIOLET, PINK].forEach((c, i) => { for (let x = 0; x < 9; x += 1) for (let y = 0; y < 4; y += 1) for (let z = 0; z < 2; z += 1) b.set(1 + i * 11 + x, y - 8, z + 1, c, { glow: 0.12, kind: WAVE, a: i * 1.4, b: 0.1 }); });
  return { cubes: b.done(10 / W, { ox: -4.9, oy: -2 }) };
}

/* ---------- Website: a browser window whose tiles are a real client site ---------- */
export const WALL = { w: 40, h: 25, size: [10, 6.25] };
function browser() {
  const { w, h } = WALL; const p = 10 / w; const out = []; const oy = -0.35;
  const page = (x, y) => { // a plain page, shown until the picture has loaded
    if (y > h - 3) return x < 7 ? VIOLET : x > w - 8 ? '#6228EE' : '#F3F0FC';
    if (y > h - 14) return x > 2 && x < 21 && y < h - 5 && y > h - 9 ? '#160A3E' : x > 2 && x < 10 && y > h - 13 && y < h - 10 ? '#6228EE' : x > 25 && x < w - 3 && y < h - 4 && y > h - 13 ? '#C9BCF3' : '#EEE8FF';
    return x % 13 > 1 && y > 1 && y < 9 ? '#E4DDF8' : '#FFFFFF';
  };
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) out.push({ x: (x + 0.5) * p - 5, y: (y + 0.5) * p - 3.125 + oy, z: 0, s: p * 0.95, c: rgb(page(x, y)), light: 1, kind: PHOTO, a: (x / w + (h - y) / h) / 2, b: 0, glow: 0 });
  for (let x = 0; x < w; x += 1) for (let y = 0; y < 3; y += 1) { // the bar on top
    const dot = y === 1 && [2, 4, 6].includes(x); const field2 = y === 1 && x > 9 && x < 30;
    out.push({ x: (x + 0.5) * p - 5, y: 3.125 + (y + 0.5) * p + oy, z: dot ? 0.1 : 0, s: p * 0.95, c: rgb(dot ? [CYAN, INDIGO, PINK][x / 2 - 1] : field2 ? '#5B45B5' : '#3A2A8C'), light: 1, kind: STILL, a: 0, b: 0, glow: dot ? 0.4 : 0 });
  }
  return { cubes: [...out, ...dust(90, 5, [-7, 7, -5, 5, -4, 2.5])] };
}

/* ---------- Search: a pin on a small map ---------- */
function pin() {
  const b = block(); const R = 6.6; const cy = 17.5; const slope = Math.tan(Math.asin(R / cy)); const meet = cy - (R * R) / cy;
  for (let y = 0; y <= 25; y += 1) for (let x = -7; x <= 7; x += 1) for (let z = -7; z <= 7; z += 1) {
    const d = Math.hypot(x, z); const up = y - cy;
    if (Math.hypot(d, up) > R && !(y <= meet && d <= Math.max(0.6, y * slope))) continue;
    if (z > 0 && Math.hypot(x, up + 0.5) < 3.2) { if (z === 2 || z === 3) b.set(x, y, z, WHITE, { glow: 0.3 }); continue; }
    if (z < -3 && d > 5.5) continue;
    b.set(x, y, z, ramp([VIOLET, '#C13BFF', PINK, '#F07BFF'], y / 25));
  }
  const top = b.done(0.285, { oy: -2.7 }); const map = block(); const road = (x, z) => x === -4 || z === 3 || x - z === 9 || (z === -6 && x > -4);
  for (let x = -11; x <= 11; x += 1) for (let z = -11; z <= 11; z += 1) {
    if (Math.hypot(x, z) > 11.6) continue; const d = Math.hypot(x, z); const at = { kind: WAVE, a: d * 0.55, b: 0.16 };
    if (road(x, z)) { map.set(x, 0, z, '#8FA8FF', { ...at, glow: 0.1 }); continue; }
    map.set(x, 0, z, d < 2.2 ? CYAN : mix(rgb('#31208A'), rgb(INDIGO), ((x * 7 + z * 13 + 200) % 5) / 9), at);
    const tall = (x * 31 + z * 17 + 900) % 11; if (d > 4.5 && tall < 2) for (let h = 1; h <= tall + 1; h += 1) map.set(x, h, z, h > 1 ? '#6E62E8' : '#5144C4', at);
  }
  return { cubes: [...top, ...map.done(0.46, { oy: -3.05 }), ...dust(40, 8, [-6, 6, -1, 5, -4, 3])] };
}

/* ---------- Marketing: a megaphone, with the message flying out ---------- */
export const MOUTH = [3.1, 0.9, 0];
function megaphone() {
  const b = block(); const L = 17;
  for (let x = 0; x < L; x += 1) {
    const r = 2.2 + (x / L) ** 1.5 * 6.4;
    for (let y = -10; y <= 10; y += 1) for (let z = -10; z <= 10; z += 1) { const d = Math.hypot(y, z); if (d <= r && d > r - 1.35) b.set(x, y, z, x > L - 3 ? WHITE : ramp([BLUE, '#00A8F0', CYAN], x / L)); if (x === 2 && d < r - 1) b.set(x, y, z, PINK, { glow: 0.3 }); }
  }
  for (let x = -5; x < 0; x += 1) for (let y = -3; y <= 3; y += 1) for (let z = -3; z <= 3; z += 1) if (Math.hypot(y, z) <= 2.9) b.set(x, y, z, x === -5 ? PINK : VIOLET);
  for (let y = -9; y <= -3; y += 1) for (let x = -3; x <= -1; x += 1) for (let z = -1; z <= 1; z += 1) b.set(x + Math.round((-3 - y) * 0.25), y, z, '#6228EE');
  const body = b.done(0.31, { ox: -2.4, oy: 0.4 }); const r = rng(21); const fly = [];
  const seen = body.filter((v) => !(v.z < -1.9)); // the far side of the horn is never looked at
  for (let i = 0; i < 260; i += 1) { const a = r() * 6.28; const q = Math.sqrt(r()) * 3.4; fly.push({ x: MOUTH[0] + 3.4 + r() * 3, y: MOUTH[1] - 0.2 + Math.sin(a) * q, z: Math.cos(a) * q, s: 0.12 + r() * 0.26, c: ramp([WHITE, CYAN, VIOLET, PINK], r()), light: 1, kind: EMIT, a: r(), b: 0.1 + r() * 0.12, glow: 0.25 }); }
  return { cubes: [...seen, ...fly] };
}

/* ---------- Automation: a question and the answer that is already being typed ---------- */
function chat() {
  const b = block();
  const bubble = (w, h, ox, oy, oz, color, tail) => { for (let x = 0; x < w; x += 1) for (let y = 0; y < h; y += 1) { const cx = Math.min(x, w - 1 - x); const cy = Math.min(y, h - 1 - y); if (Math.hypot(Math.max(0, 3 - cx), Math.max(0, 3 - cy)) > 3.3) continue; for (let z = 0; z < 3; z += 1) b.set(x + ox, y + oy, z + oz, color(x / w, y / h)); } for (let i = 0; i < 4; i += 1) for (let j = 0; j <= 3 - i; j += 1) for (let z = 0; z < 3; z += 1) b.set(tail > 0 ? ox + w - 5 - j : ox + 4 + j, oy - 1 - i, z + oz, color(tail > 0 ? 1 : 0, 0)); };
  bubble(22, 9, 0, 17, -2, (x) => ramp(['#4A38B0', '#5B45C8'], x), -1);
  for (let i = 0; i < 2; i += 1) for (let x = 0; x < (i ? 9 : 15); x += 1) b.set(3 + x, 22 - i * 3, 1, '#B9AEFF', { glow: 0.05 });
  bubble(29, 13, 8, 0, 0, (x, y) => ramp([CYAN, INDIGO, VIOLET, '#C13BFF'], x * 0.8 + y * 0.2), 1);
  [0, 1, 2].forEach((i) => { for (let x = 0; x < 3; x += 1) for (let y = 0; y < 3; y += 1) for (let z = 0; z < 2; z += 1) b.set(15 + i * 6 + x, 5 + y, 3 + z, WHITE, { kind: DOT, a: i * 0.9, glow: 0.35 }); });
  return { cubes: [...b.done(10 / 37, { ox: -4.9, oy: -2.9 }), ...dust(60, 31, [-6, 6, -4.5, 4.5, -4, 2])] };
}

/* ---------- Care: a shield, with something always going round it ---------- */
function shield() {
  const W = 24; const H = 28; const b = block();
  const cells = raster(W, H, (g) => { g.beginPath(); g.moveTo(12, 0.4); g.bezierCurveTo(16, 3.6, 20, 4.2, 23.6, 4.4); g.bezierCurveTo(23.6, 15, 21, 23, 12, 27.6); g.bezierCurveTo(3, 23, 0.4, 15, 0.4, 4.4); g.bezierCurveTo(4, 4.2, 8, 3.6, 12, 0.4); g.fill(); });
  const inside = new Set(cells.map(([x, y]) => `${x},${y}`)); const edge = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => !inside.has(`${x + i},${y + j}`));
  for (const [x, y] of cells) { const rim = edge(x, y); const d = Math.round(2.4 * (1 - Math.hypot((x - 11.5) / 13, (y - 14) / 16))); for (let z = 0; z <= (rim ? 3 : 1 + d); z += 1) b.set(x, y, z, rim ? '#BFF1FF' : ramp(['#0A4BE0', BLUE, CYAN], (x / W) * 0.4 + (y / H) * 0.6)); }
  const tick = raster(W, H, (g) => { g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(6, 13.6); g.lineTo(10.4, 18); g.lineTo(18, 9.4); g.stroke(); });
  for (const [x, y] of tick) for (let z = 3; z < 6; z += 1) b.set(x, y, z, WHITE, { glow: 0.3 });
  const r = rng(41); const ring = Array.from({ length: 84 }, (_, i) => ({ x: 5.4 + r() * 0.5, y: (r() - 0.5) * 0.6, z: 0, s: 0.12 + r() * 0.26, c: ramp([CYAN, INDIGO, VIOLET, PINK], i / 84), light: 1, kind: ORBIT, a: (i / 84) * 6.283, b: 0.32, glow: 0.2 }));
  return { cubes: [...b.done(8 / H, { ox: (-W / 2 + 0.5) * (8 / H), oy: -3.9, oz: -0.5 }), ...ring] };
}

/* ---------- Results: bars that grow, and the line over them ---------- */
function chart() {
  const b = block(); const tall = [5, 8, 7, 12, 15, 21];
  tall.forEach((h, i) => { for (let x = 0; x < 4; x += 1) for (let y = 0; y < h; y += 1) for (let z = 0; z < 4; z += 1) b.set(i * 6 + x, y, z, ramp([CYAN, INDIGO, VIOLET, PINK], (i / 5) * 0.8 + (y / 21) * 0.2), { glow: y === h - 1 ? 0.22 : 0 }); });
  for (let x = -1; x < 35; x += 1) for (let z = -1; z < 6; z += 1) b.set(x, -1, z, '#3A2A8C');
  const dots = [[1.5, 9], [7.5, 12], [13.5, 11], [19.5, 16], [25.5, 19], [31.5, 25]]; const line = [];
  for (let i = 0; i < 5; i += 1) for (let t = 0; t < 9; t += 1) { const k = t / 9; line.push({ x: dots[i][0] + (dots[i + 1][0] - dots[i][0]) * k, y: dots[i][1] + (dots[i + 1][1] - dots[i][1]) * k, big: t === 0 }); }
  line.push({ x: 31.5, y: 25, big: true });
  const p = 0.285; return { cubes: [...b.done(p, { ox: -16.8 * p, oy: -11.5 * p }), ...line.map((v, i) => ({ x: (v.x - 16.8) * p, y: (v.y - 11.5) * p, z: 0.9, s: v.big ? 0.42 : 0.2, c: rgb(WHITE), light: 1, kind: DOT, a: i * 0.16, b: 0, glow: 0.35 })), ...dust(50, 12, [-6, 6, -3, 5, -4, 3])] };
}

/* ---------- Questions: one large question mark ---------- */
function question(font) {
  const W = 26; const H = 34; const b = block();
  const cells = raster(W, H, (g) => { g.fillStyle = '#fff'; g.font = `600 46px ${font}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('?', W / 2, H - 1); });
  for (const [x, y] of cells) for (let z = 0; z < 5; z += 1) { const low = y < 8; b.set(x, y, z, low ? CYAN : z === 4 ? ramp([VIOLET, '#C13BFF', PINK], y / H) : '#4A2FB8', low ? { glow: 0.25, kind: WAVE, a: 0, b: 0.35 } : {}); }
  const p = 0.255; return { cubes: [...b.done(p, { ox: (-W / 2 + 0.5) * p, oy: (-H / 2 + 0.5) * p }), ...dust(90, 14, [-6, 6, -4.5, 4.5, -4, 3])] };
}

/* ---------- Prices: a tag with the price on it ---------- */
function tag(font) {
  const W = 34; const H = 21; const b = block();
  const cells = raster(W, H, (g) => { g.beginPath(); g.moveTo(8, 0.5); g.lineTo(32, 0.5); g.quadraticCurveTo(33.6, 0.5, 33.6, 2.2); g.lineTo(33.6, 18.8); g.quadraticCurveTo(33.6, 20.5, 32, 20.5); g.lineTo(8, 20.5); g.lineTo(0.6, 12.2); g.quadraticCurveTo(-0.4, 10.5, 0.6, 8.8); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(7, 10.5, 2.1, 0, 7); g.fill(); });
  for (const [x, y] of cells) for (let z = 0; z < 3; z += 1) b.set(x, y, z, z === 2 ? ramp([CYAN, INDIGO, VIOLET, PINK], (x / W) * 0.75 + (y / H) * 0.25) : '#31208A');
  const sum = raster(W, H, (g) => { g.fillStyle = '#fff'; g.font = `600 18px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 20.6, 11.4); });
  for (const [x, y] of sum) for (let z = 3; z < 5; z += 1) b.set(x, y, z, WHITE, { glow: 0.3 });
  const p = 0.295; const cord = Array.from({ length: 46 }, (_, i) => { const t = i / 45; return { x: -4.0 - Math.sin(t * 3.1) * 1.5 + t * 1.2, y: t * 4.1, z: 0.3 + Math.sin(t * 6.28) * 0.5, s: 0.17, c: ramp([WHITE, CYAN], t), light: 1, kind: STILL, a: 0, b: 0, glow: 0.2 }; });
  return { cubes: [...b.done(p, { ox: (-W / 2 + 0.5) * p + 0.3, oy: (-H / 2 + 0.5) * p - 0.4 }), ...cord, ...dust(80, 16, [-6, 6, -4.5, 4.5, -4, 3])] };
}

/* ---------- Articles: a page that is being written ---------- */
function article() {
  const W = 23; const H = 29; const b = block(); const line = (y, from, to, c, more) => { for (let x = from; x < to; x += 1) b.set(x, y, 2, c, more); };
  for (let x = 0; x < W; x += 1) for (let y = 0; y < H; y += 1) { const fold = x - (W - 6) + (y - (H - 6)); if (x > W - 7 && y > H - 7 && fold > 5) continue; const flap = x > W - 7 && y > H - 7; for (let z = 0; z < 2; z += 1) b.set(x, y, z, flap ? '#B9AEFF' : z ? '#F1EDFF' : VIOLET); }
  for (let y = 23; y < 26; y += 1) line(y, 2, 14, '#6228EE');
  for (let y = 13; y < 21; y += 1) for (let x = 2; x < W - 2; x += 1) b.set(x, y, 2, y - 13 < 2 + Math.round(2.4 + 2.4 * Math.sin(x * 0.62)) ? ramp([CYAN, INDIGO, VIOLET, PINK], x / W) : '#D8CEFB', { glow: 0.05 });
  [10, 7, 4].forEach((y, i) => { const end = [W - 2, W - 5, 11][i]; for (let x = 2; x < end; x += 1) if ((x + i) % 6) b.set(x, y, 2, '#7A6BC4', { kind: DOT, a: i * 1.3 + x * 0.12, b: 0 }); });
  for (let y = 3; y < 6; y += 1) for (let z = 2; z < 4; z += 1) b.set(12, y, z, CYAN, { glow: 0.5 }); // where the next word goes
  const p = 0.285; return { cubes: [...b.done(p, { ox: (-W / 2 + 0.5) * p, oy: (-H / 2 + 0.5) * p }), ...dust(90, 18, [-6, 6, -4.5, 4.5, -4, 3])] };
}

/* ---------- Software: a phone with its apps ---------- */
function phone() {
  const W = 17; const H = 31; const b = block();
  const cells = raster(W, H, (g) => { g.beginPath(); g.roundRect(0.1, 0.1, W - 0.2, H - 0.2, 3.4); g.fill(); }); const inside = new Set(cells.map(([x, y]) => `${x},${y}`));
  for (const [x, y] of cells) { const rim = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => !inside.has(`${x + i},${y + j}`)); for (let z = 0; z < (rim ? 4 : 3); z += 1) b.set(x, y, z, rim ? ramp([CYAN, INDIGO, VIOLET, PINK], (x + y) / (W + H)) : z === 2 ? mix(rgb('#2A1A6B'), rgb('#4A38B0'), y / H) : NIGHT); }
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 3; c += 1) { const n = r * 3 + c; const wide = r === 0; if (wide && c) continue; for (let x = 0; x < (wide ? 11 : 3); x += 1) for (let y = 0; y < 3; y += 1) for (let z = 3; z < 5; z += 1) b.set(3 + c * 4 + x, 22 - r * 5 + y, z, wide ? WHITE : [CYAN, VIOLET, PINK, BLUE, '#C13BFF', INDIGO, PINK, CYAN, VIOLET][n % 9], { glow: 0.16, kind: WAVE, a: n * 0.8, b: 0.12 }); }
  const p = 0.268; return { cubes: [...b.done(p, { ox: (-W / 2 + 0.5) * p, oy: (-H / 2 + 0.5) * p }), ...dust(100, 20, [-6, 6, -4.5, 4.5, -4, 3])] };
}

/* ---------- The team: three people at one table ---------- */
function team() {
  const b = block();
  const person = (ox, oz, tall, skin, shirt) => {
    for (let x = -6; x <= 6; x += 1) for (let y = 0; y < 10; y += 1) for (let z = -3; z <= 3; z += 1) { const w = 6.2 * Math.sqrt(Math.max(0, 1 - ((y - 1) / 10.5) ** 2)); if (Math.hypot(x / w, z / 3.4) <= 1) b.set(ox + x, y + tall, oz + z, ramp(shirt, (y + 1) / 10)); }
    for (let x = -4; x <= 4; x += 1) for (let y = -4; y <= 4; y += 1) for (let z = -4; z <= 4; z += 1) { const d = Math.hypot(x, y, z); if (d <= 4.3) b.set(ox + x, 15 + tall + y, oz + z, y > 1.4 || z < -1.5 ? shirt[0] : skin); }
  };
  person(-11, -2, 0, '#E9C9FF', ['#5B2BD8', '#8B45FF']); person(11, -2, 0, '#C9D6FF', ['#0A4BE0', '#00A8F0']); person(0, 1, 2, '#FFFFFF', ['#A12BE8', PINK]);
  for (let x = -18; x <= 18; x += 1) for (let z = 3; z <= 9; z += 1) if (Math.hypot(x / 18.5, (z - 5) / 5) <= 1) { b.set(x, -1, z, '#4A38B0'); b.set(x, -2, z, NIGHT); }
  [[-11, CYAN], [0, WHITE], [11, PINK]].forEach(([ox, c], i) => { for (let x = -3; x <= 3; x += 1) for (let y = 0; y < 5; y += 1) b.set(ox + x, y, 7, y === 0 ? '#B9AEFF' : c, { glow: 0.25, kind: y ? WAVE : STILL, a: i * 1.6, b: 0.05 }); });
  return { cubes: [...b.done(0.262, { oy: -2.3, view: true }), ...dust(80, 51, [-6, 6, -3.5, 4.6, -4, 2])] };
}

/* ---------- Contact: a letter on its way out of the envelope ---------- */
function envelope() {
  const W = 35; const H = 22; const b = block();
  for (let x = 0; x < W; x += 1) for (let y = 0; y < H; y += 1) {
    const fold = Math.abs(x - (W - 1) / 2) * (H * 0.62) / (W / 2);
    if (y > 9 && (x < 5 || x > W - 6)) b.set(x, y, 0, '#4A2FB8'); // the rest of the back is never seen
    if (y <= H - 1 - (H * 0.62 - fold)) { const seam = Math.abs(y - (H - 1 - (H * 0.62 - fold))) < 1.2; for (let z = 4; z < 6; z += 1) b.set(x, y, z, seam ? WHITE : ramp([CYAN, INDIGO, VIOLET, PINK], (x / W) * 0.7 + (y / H) * 0.3), seam ? { glow: 0.15 } : {}); }
    if (x === W - 1) for (let z = 1; z < 4; z += 1) b.set(x, y, z, INDIGO);
  }
  for (let x = 4; x < W - 4; x += 1) for (let y = 7; y < 31; y += 1) for (let z = 2; z < 4; z += 1) { if (b.has(x, y + 1, 4)) continue; const l = 30 - y; const text = z === 3 && x > 6 && ((l === 3 && x < 17) || (l === 6 && x < 27) || (l === 9 && x < 24) || (l === 12 && x < 27)); b.set(x, y, z, text ? (l === 3 ? '#6228EE' : '#8F7FD6') : '#F6F3FF', text ? { glow: 0.05 } : {}); }
  const p = 0.262; const r = rng(61); const trail = Array.from({ length: 48 }, (_, i) => { const t = i / 47; return { x: 2.2 + t * 3.6 + (r() - 0.5) * 0.7, y: 2.2 + Math.sin(t * 2.6) * 2 + (r() - 0.5) * 0.7, z: 0.6 + r(), s: 0.1 + (1 - t) * 0.24, c: ramp([WHITE, CYAN, VIOLET, PINK], t), light: 1, kind: DRIFT, a: r() * 6.28, b: 0.6, glow: 0.25 }; });
  return { cubes: [...b.done(p, { ox: (-W / 2 + 0.5) * p, oy: -15.5 * p, view: true }), ...trail, ...dust(26, 62, [-6, 6, -4.4, 4.4, -4, 2])] };
}

/* ---------- Places: a small planet with lights where the clients are ---------- */
function globe() {
  const b = block(); const R = 11.5; const land = (x, y, z) => { const a = Math.atan2(x, z); const l = Math.asin(y / R); return Math.sin(a * 2.1 + 0.6) * 0.9 + Math.cos(l * 3.2 + a * 1.3) * 0.8 + Math.sin(a * 4.3 - l * 2.7) * 0.5 > 0.2; };
  for (let x = -12; x <= 12; x += 1) for (let y = -12; y <= 12; y += 1) for (let z = -12; z <= 12; z += 1) {
    const d = Math.hypot(x, y, z); if (d > R || d < R - 1.1 || z < -2) continue; const on = land(x, y, z);
    b.set(x, y, z, on ? ramp([CYAN, INDIGO, VIOLET, PINK], (y + 12) / 24) : '#2B1B78');
  }
  [[-0.5, 0.75], [0.35, 0.55], [0.75, -0.1], [-0.05, 0.15], [-0.75, -0.2], [0.25, -0.6]].forEach(([a, l], i) => { const q = [Math.sin(a) * Math.cos(l), Math.sin(l), Math.cos(a) * Math.cos(l)]; for (let h = 0; h < 4; h += 1) b.set(...q.map((v) => Math.round(v * (R + h))), h > 1 ? WHITE : PINK, { glow: 0.45, kind: h > 1 ? DOT : STILL, a: i * 1.1 }); });
  const r = rng(71); const ring = Array.from({ length: 96 }, (_, i) => ({ x: 5 + r() * 0.35, y: (r() - 0.5) * 0.3, z: 0, s: 0.1 + r() * 0.2, c: ramp([CYAN, INDIGO, VIOLET, PINK], i / 96), light: 1, kind: ORBIT, a: (i / 96) * 6.283, b: 0.22, glow: 0.25 }));
  return { cubes: [...b.done(0.3), ...ring] };
}

/* ---------- AI: a friendly machine that is listening ---------- */
function robot() {
  const b = block(); const W = 25; const H = 19; const D = 11;
  for (let x = 0; x < W; x += 1) for (let y = 0; y < H; y += 1) for (let z = 0; z < D; z += 1) { const cx = Math.max(0, 3 - Math.min(x, W - 1 - x)); const cy = Math.max(0, 3 - Math.min(y, H - 1 - y)); const cz = Math.max(0, 2 - Math.min(z, D - 1 - z)); if (Math.hypot(cx, cy, cz) > 3.4) continue; b.set(x, y, z, ramp(['#0A4BE0', INDIGO, VIOLET, '#C13BFF'], (x / W) * 0.6 + (y / H) * 0.4)); }
  for (let x = 3; x < W - 3; x += 1) for (let y = 3; y < H - 3; y += 1) b.set(x, y, D, '#160A3E');
  [7, 15].forEach((ox, i) => { for (let x = 0; x < 4; x += 1) for (let y = 0; y < 5; y += 1) b.set(ox - 1 + x, 9 + y, D + 1, CYAN, { glow: 0.5, kind: DOT, a: i * 0.25 }); });
  for (let x = 8; x < 17; x += 1) b.set(x, 5 + (x < 10 || x > 14 ? 1 : 0), D + 1, WHITE, { glow: 0.35 });
  for (let y = 0; y < 4; y += 1) b.set(12, H + y, 5, '#B9AEFF'); for (let x = 11; x < 14; x += 1) for (let y = 0; y < 3; y += 1) for (let z = 4; z < 7; z += 1) b.set(x, H + 4 + y, z, PINK, { glow: 0.45, kind: WAVE, a: 0, b: 0.12 });
  [-2, W].forEach((ox) => { for (let x = 0; x < 2; x += 1) for (let y = 6; y < 13; y += 1) for (let z = 3; z < 8; z += 1) b.set(ox + x, y, z, '#00A8F0'); });
  for (let x = 5; x < W - 5; x += 1) for (let y = -8; y < -1; y += 1) for (let z = 2; z < 9; z += 1) b.set(x, y, z, y === -5 && z === 8 && x > 9 && x < 15 ? CYAN : '#3A2A8C', y === -5 && z === 8 && x > 9 && x < 15 ? { glow: 0.4 } : {});
  const p = 0.268; return { cubes: [...b.done(p, { ox: -12 * p, oy: -8.6 * p, oz: -5 * p, view: true }), ...dust(70, 81, [-6, 6, -4.4, 4.4, -4, 2])] };
}

/* ---------- Automation: two wheels that hold each other ---------- */
function gears() {
  const b = block();
  const wheel = (ox, oy, R, hole, teeth, z0, stops, k) => { for (let x = -R - 3; x <= R + 3; x += 1) for (let y = -R - 3; y <= R + 3; y += 1) { const d = Math.hypot(x, y); const a = Math.atan2(y, x) + k; const tooth = Math.cos(a * teeth) > 0; if (d < hole || d > R + (tooth ? 2.2 : 0)) continue; const rim = d < hole + 1.2; for (let z = 0; z < 4; z += 1) b.set(ox + x, oy + y, z0 + z, rim ? WHITE : ramp(stops, (x + y + 2 * R) / (4 * R)), rim ? { glow: 0.12 } : {}); } };
  wheel(-5, 2, 9, 3.4, 9, 0, [CYAN, BLUE, INDIGO], 0); wheel(9, -6, 6, 2.2, 6, 1, [VIOLET, '#C13BFF', PINK], 0.3);
  const p = 0.3; const r = rng(91); const flow = Array.from({ length: 84 }, (_, i) => ({ x: 5.2 + r() * 0.4, y: (r() - 0.5) * 0.4, z: 0, s: 0.12 + r() * 0.22, c: ramp([CYAN, INDIGO, VIOLET, PINK], i / 84), light: 1, kind: ORBIT, a: (i / 84) * 6.283, b: 0.4, glow: 0.2 }));
  return { cubes: [...b.done(p, { ox: -0.1, oy: 0.2, oz: -0.5, view: true }), ...flow] };
}

const BUILD = { team, envelope, globe, robot, gears, chart, question, tag, article, phone, field, letters, browser, pin, megaphone, chat, shield, mark: () => { const m = mark(); return { ...m, cubes: [...m.cubes, ...dust(150, 3, [-7, 8.5, -6, 6.5, -6, 2.6], { min: 0.1, max: 0.34, big: 0.12, dim: 0.7 })] }; },
  // Behind the drawn logo in the hero: the same mark, with loose cubes only on its open side.
  hero: () => { const m = mark(); return { ...m, cubes: [...m.cubes, ...dust(110, 9, [-2, 7.5, -5.5, 6.2, -5, 2.4], { min: 0.14, max: 0.44, big: 0.18, dim: 0.9, glow: 0.35 })] }; } };

/* Writes the shape into its rows of the data picture. Cubes that a shape does not need wait inside it at size 0. */
export function writeShape(name, k, data, font) {
  const { cubes, width } = BUILD[name](font); const r = rng(77 + k); const n = Math.min(COUNT, cubes.length);
  // Neighbours stay roughly together from shape to shape, so the pixels travel as ribbons, not as noise.
  const order = cubes.slice(0, n).map((v, i) => [name === 'field' && !i ? -1e3 : v.x + (r() - 0.5) * 5, v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const gap = n / COUNT; let seen = -1;
  for (let i = 0; i < COUNT; i += 1) {
    const j = Math.min(n - 1, Math.floor(i * gap)); const own = j !== seen; seen = j; const v = order[j]; const at = (row) => ((k * ROWS + row) * COUNT + i) * 4;
    data.set([v.x, v.y, v.z, own ? v.s : 0], at(0)); data.set([...v.c.map(lin), v.light], at(1)); data.set([v.kind, v.a, v.b, v.glow], at(2));
  }
  return { width: width || 10, count: cubes.length };
}
