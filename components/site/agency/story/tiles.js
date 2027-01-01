/* The picture under the mouse becomes a wall of small 3D tiles: they lean towards the pointer, and on a client site they turn over,
   one after another, and show the rest of the page. One canvas for every card; it moves to the card in use. */
import { WebGLRenderer } from 'three/src/renderers/WebGLRenderer.js';
import { PerspectiveCamera } from 'three/src/cameras/PerspectiveCamera.js';
import { Scene } from 'three/src/scenes/Scene.js';
import { Mesh } from 'three/src/objects/Mesh.js';
import { ShaderMaterial } from 'three/src/materials/ShaderMaterial.js';
import { BoxGeometry } from 'three/src/geometries/BoxGeometry.js';
import { InstancedBufferGeometry } from 'three/src/core/InstancedBufferGeometry.js';
import { Texture } from 'three/src/textures/Texture.js';
import { Vector2 } from 'three/src/math/Vector2.js';
import { Vector4 } from 'three/src/math/Vector4.js';
import { LinearFilter, LinearMipmapLinearFilter } from 'three/src/constants.js';
import { hideWhileLost } from './lost';

const VERT = /* glsl */`
uniform vec2 uGrid; uniform vec2 uSize; uniform vec2 uPoint; uniform float uOn; uniform vec2 uFrom; uniform float uFlip;
varying vec2 vUv; varying float vFace; varying float vShade; varying float vStir; varying float vAcross;
mat3 turn(vec3 k, float t) { float c = cos(t); float s = sin(t); float o = 1. - c; return mat3(o*k.x*k.x+c, o*k.x*k.y+k.z*s, o*k.z*k.x-k.y*s, o*k.x*k.y-k.z*s, o*k.y*k.y+c, o*k.y*k.z+k.x*s, o*k.z*k.x+k.y*s, o*k.y*k.z-k.x*s, o*k.z*k.z+c); }
void main() {
  int cols = int(uGrid.x + .5); vec2 cell = vec2(float(gl_InstanceID % cols), float(gl_InstanceID / cols)); vec2 c = uSize / uGrid; vec2 mid = vec2((cell.x + .5) * c.x, -(cell.y + .5) * c.y) + vec2(-uSize.x, uSize.y) * .5;
  vec2 d = mid - uPoint; float r = uSize.x * .2; float near = exp(-dot(d, d) / (r * r)) * uOn;
  float order = length(mid - uFrom) / length(uSize); float u = clamp(uFlip * 2.1 - order * 1.1, 0., 1.); u = u * u * (3. - 2. * u); float over = sin(u * 3.14159265);
  mat3 R = turn(normalize(vec3(-d.y, d.x, .001)), near * .42) * turn(vec3(1., 0., 0.), u * 3.14159265); vStir = max(near, over);
  vec3 local = R * (position * vec3(c, c.x * .5) * (1. - .1 * vStir)); vec3 at = vec3(mid + normalize(d + .001) * near * c.x * .3, near * c.x * 1.5 + over * c.x * 1.9 - c.x * .25);
  vec3 n = R * normal; vShade = .74 + .3 * max(0., dot(n, normalize(vec3(-.35, .6, .75)))); vFace = normal.z;
  vec2 q = vec2(position.x + .5, normal.z < -.5 ? position.y + .5 : .5 - position.y); vUv = (cell + q) / uGrid; vAcross = cell.x / uGrid.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(at + local, 1.);
}`;
const FRAG = /* glsl */`
uniform sampler2D uA; uniform sampler2D uB; uniform vec4 uCutA; uniform vec4 uCutB;
varying vec2 vUv; varying float vFace; varying float vShade; varying float vStir; varying float vAcross;
void main() {
  vec3 col = vFace > .5 ? texture2D(uA, uCutA.xy + vUv * uCutA.zw).rgb : vFace < -.5 ? texture2D(uB, uCutB.xy + vUv * uCutB.zw).rgb : mix(mix(vec3(0., .81, 1.), vec3(.42, .3, 1.), smoothstep(0., .55, vAcross)), vec3(.88, .29, 1.), smoothstep(.55, 1., vAcross));
  gl_FragColor = vec4(col * mix(1., vShade, min(1., vStir * 1.4)), 1.);
}`;

const lerp = (a, b, t) => a + (b - a) * t;
const picture = async (src) => {
  const r = await fetch(src, { mode: 'cors' }); if (!r.ok) throw new Error(`picture ${r.status}`); let bmp = await createImageBitmap(await r.blob());
  if (bmp.height > 8000) bmp = await createImageBitmap(bmp, 0, 0, bmp.width, 8000);
  const t = new Texture(bmp); t.flipY = false; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return { t, w: bmp.width, h: bmp.height };
};

export function createTiles() {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); canvas.style.cssText = 'opacity:0;transition:opacity .28s;pointer-events:none';
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }); hideWhileLost(canvas); gl.setClearColor(0x160a3e, 1); gl.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
  const box = new BoxGeometry(1, 1, 1); const geo = new InstancedBufferGeometry(); geo.setIndex(box.index); ['position', 'normal'].forEach((k) => geo.setAttribute(k, box.attributes[k]));
  const u = { uA: { value: null }, uB: { value: null }, uCutA: { value: new Vector4(0, 0, 1, 1) }, uCutB: { value: new Vector4(0, 0, 1, 1) }, uGrid: { value: new Vector2(24, 16) }, uSize: { value: new Vector2(1, 1) }, uPoint: { value: new Vector2() }, uOn: { value: 0 }, uFrom: { value: new Vector2() }, uFlip: { value: 0 } };
  const mesh = new Mesh(geo, new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u })); mesh.frustumCulled = false; const scene = new Scene(); scene.add(mesh); const cam = new PerspectiveCamera(28, 1, 1, 10000);
  const cache = new Map(); const get = (src) => { if (!cache.has(src)) { cache.set(src, picture(src)); if (cache.size > 8) { const [old, v] = cache.entries().next().value; cache.delete(old); v.then((x) => { if (x.t !== u.uA.value && x.t !== u.uB.value) x.t.dispose(); }).catch(() => {}); } } return cache.get(src); };
  let el = null; let turn = 0; let raf = 0; let last = 0; let W = 1; let H = 1; let on = 0; const m = { x: 0, y: 0, tx: 0, ty: 0 }; let page = null; let step = 0; let wait = 0; let flip = -1; let away = 0;
  // the part of a picture that a card shows: full width from the top, or full height from the middle
  const cut = (v, x, down = 0) => { const need = (H / W) * x.w; if (need <= x.h) v.set(0, Math.min(down * need, x.h - need) / x.h, 1, need / x.h); else { const wide = (W / H) * x.h; v.set((x.w - wide) / 2 / x.w, 0, wide / x.w, 1); } };
  const frame = (now) => {
    raf = requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    m.x = lerp(m.x, m.tx, 1 - Math.exp(-dt * 10)); m.y = lerp(m.y, m.ty, 1 - Math.exp(-dt * 10)); on = lerp(on, away ? 0 : 1, 1 - Math.exp(-dt * 5)); u.uPoint.value.set(m.x, m.y); u.uOn.value = on;
    if (page && !away) {
      if (flip < 0) { wait += dt; if (wait > (step ? 2.1 : 0.45)) { const screens = Math.ceil(page.h / ((H / W) * page.w)); step = (step + 1) % Math.max(1, Math.min(screens, 9)); if (screens > 1) { cut(u.uCutB.value, page, step); u.uB.value = page.t; u.uFrom.value.set(m.x, m.y); flip = 0; } wait = 0; } }
      else { flip += dt / 1.15; if (flip >= 1) { u.uA.value = u.uB.value; u.uCutA.value.copy(u.uCutB.value); flip = -1; } }
      u.uFlip.value = Math.max(0, flip);
    }
    gl.render(scene, cam); if (away && now - away > 320) { cancelAnimationFrame(raf); raf = 0; canvas.remove(); el = null; }
  };
  const point = (e) => { const r = el.getBoundingClientRect(); m.tx = ((e.clientX - r.left) / r.width - 0.5) * W; m.ty = (0.5 - (e.clientY - r.top) / r.height) * H; };
  return {
    async over(node, e) {
      if (node === el && !away) { point(e); return; }
      const me = ++turn; const bare = node.tagName === 'IMG'; const img = bare ? node : node.querySelector('img'); if (!img) return;
      const top = await get(img.currentSrc || img.src); if (me !== turn) return;
      el = node; away = 0; page = null; step = 0; wait = 0; flip = -1; on = 0; W = node.clientWidth; H = node.clientHeight; gl.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan((14 * Math.PI) / 180); cam.updateProjectionMatrix();
      const cols = Math.max(14, Math.min(30, Math.round(W / 24))); const rows = Math.max(6, Math.round((cols * H) / W)); u.uGrid.value.set(cols, rows); u.uSize.value.set(W, H); geo.instanceCount = cols * rows;
      u.uA.value = top.t; u.uB.value = top.t; cut(u.uCutA.value, top); u.uCutB.value.copy(u.uCutA.value); u.uFlip.value = 0; point(e); m.x = m.tx; m.y = m.ty; u.uFrom.value.set(m.x, m.y);
      // a picture without a frame: the canvas lies exactly over it, inside the same parent
      const host = bare ? node.parentElement : node;
      if (bare) { if (getComputedStyle(host).position === 'static') host.style.position = 'relative'; Object.assign(canvas.style, { position: 'absolute', left: `${node.offsetLeft}px`, top: `${node.offsetTop}px`, width: `${W}px`, height: `${H}px`, borderRadius: getComputedStyle(node).borderRadius }); }
      else Object.assign(canvas.style, { position: '', left: '', top: '', borderRadius: '', width: '', height: '' });
      host.appendChild(canvas); last = performance.now(); cancelAnimationFrame(raf); frame(last); requestAnimationFrame(() => { canvas.style.opacity = 1; });
      const full = node.dataset.tiles; if (full) get(full).then((x) => { if (me === turn) page = x; }).catch(() => {});
    },
    leave() { turn += 1; if (el && !away) { away = performance.now(); canvas.style.opacity = 0; } },
  };
}
