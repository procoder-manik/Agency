/* The 3D stage behind the hero and the story: 1,500 small cubes in one draw call. The graphics card moves them from one shape
   to the next, so scrolling costs the page almost nothing. Loaded after the page is ready, and asleep whenever it is off screen. */
import { WebGLRenderer } from 'three/src/renderers/WebGLRenderer.js';
import { PerspectiveCamera } from 'three/src/cameras/PerspectiveCamera.js';
import { Scene } from 'three/src/scenes/Scene.js';
import { Mesh } from 'three/src/objects/Mesh.js';
import { ShaderMaterial } from 'three/src/materials/ShaderMaterial.js';
import { InstancedBufferGeometry } from 'three/src/core/InstancedBufferGeometry.js';
import { InstancedBufferAttribute } from 'three/src/core/InstancedBufferAttribute.js';
import { DataTexture } from 'three/src/textures/DataTexture.js';
import { Texture } from 'three/src/textures/Texture.js';
import { Vector2 } from 'three/src/math/Vector2.js';
import { Vector3 } from 'three/src/math/Vector3.js';
import { Matrix4 } from 'three/src/math/Matrix4.js';
import { FloatType, RGBAFormat, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter } from 'three/src/constants.js';
import { BufferAttribute } from 'three/src/core/BufferAttribute.js';
import { COUNT, ROWS, MOUTH, WALL, writeShape } from './shapes';
import { hideWhileLost } from './lost';

/* How each shape stands: turn, tilt, how much of its space it takes and a small lift. */
const POSE = {
  hero: { yaw: 0, pitch: 0, fit: 1 }, field: { yaw: 0.12, pitch: -0.06, fit: 0.92 }, letters: { yaw: -0.42, pitch: 0.12, fit: 0.94 }, browser: { yaw: -0.36, pitch: 0.1, fit: 1.06 },
  pin: { yaw: 0.5, pitch: 0.42, fit: 0.86 }, megaphone: { yaw: -0.78, pitch: 0.12, fit: 0.94, roll: 0.14 }, chat: { yaw: -0.38, pitch: 0.1, fit: 0.96 }, shield: { yaw: -0.4, pitch: 0.08, fit: 0.86 }, mark: { yaw: -0.26, pitch: 0.06, fit: 0.86 },
  team: { yaw: -0.3, pitch: 0.2, fit: 1 }, envelope: { yaw: -0.42, pitch: 0.12, fit: 0.98, roll: 0.05 }, globe: { yaw: 0, pitch: 0.22, fit: 0.98, roll: 0.12 }, robot: { yaw: -0.42, pitch: 0.14, fit: 0.96 }, gears: { yaw: -0.46, pitch: 0.12, fit: 0.96 },
  chart: { yaw: -0.5, pitch: 0.24, fit: 0.98 }, question: { yaw: -0.46, pitch: 0.08, fit: 0.94 }, tag: { yaw: -0.44, pitch: 0.16, fit: 0.96, roll: 0.16 }, article: { yaw: -0.5, pitch: 0.14, fit: 0.94, roll: -0.04 }, phone: { yaw: -0.52, pitch: 0.12, fit: 0.96, roll: -0.08 },
};

const VERT = /* glsl */`
uniform highp sampler2D uData; uniform float uP; uniform float uTime; uniform vec3 uPointer; uniform float uPointerOn; uniform vec2 uShift; uniform float uTight; uniform float uFlip; uniform float uIn; uniform float uCalm;
attribute vec4 aSeed;
varying vec3 vN; varying vec3 vV; varying vec3 vC; varying float vLight; varying float vGlow; varying float vPhoto; varying vec2 vWall; varying float vTurn;
struct Cube { vec3 p; float s; vec3 c; float light; float kind; float a; float b; float glow; };
mat3 turn(vec3 k, float t) { float c = cos(t); float s = sin(t); float o = 1. - c; return mat3(o*k.x*k.x+c, o*k.x*k.y+k.z*s, o*k.z*k.x-k.y*s, o*k.x*k.y-k.z*s, o*k.y*k.y+c, o*k.y*k.z+k.x*s, o*k.z*k.x+k.y*s, o*k.y*k.z-k.x*s, o*k.z*k.z+c); }
Cube take(int k) {
  vec4 d0 = texelFetch(uData, ivec2(gl_InstanceID, k * ${ROWS}), 0); vec4 d1 = texelFetch(uData, ivec2(gl_InstanceID, k * ${ROWS} + 1), 0); vec4 d2 = texelFetch(uData, ivec2(gl_InstanceID, k * ${ROWS} + 2), 0);
  Cube q; q.p = d0.xyz; q.s = d0.w; q.c = d1.rgb; q.light = d1.a; q.kind = d2.x; q.a = d2.y; q.b = d2.z; q.glow = d2.w;
  float t = uTime;
  if (q.kind > .5 && q.kind < 1.5) { q.p += vec3(sin(t * .31 * q.b + q.a), cos(t * .37 * q.b + q.a * 1.7), sin(t * .23 * q.b + q.a * 2.3)) * .34; }
  else if (q.kind > 2.5 && q.kind < 3.5) { float w = sin(t * 1.7 - q.a); q.p.y += w * q.b; q.glow += max(0., w) * .22; }
  else if (q.kind > 3.5 && q.kind < 4.5) { float f = fract(t * q.b + q.a); vec3 from = vec3(${MOUTH.map((v) => v.toFixed(2)).join(', ')}); q.p = mix(from + (q.p - from) * vec3(0., .55, .55), q.p, f); q.p.x += f * f * 1.2; q.s *= smoothstep(0., .12, f) * (1. - smoothstep(.6, 1., f)); }
  else if (q.kind > 4.5 && q.kind < 5.5) { float w = max(0., sin(t * 3.4 - q.a)); q.p.y += w * .34; q.p.z += w * .16; }
  else if (q.kind > 5.5 && q.kind < 6.5) { float r = q.a + t * q.b; float up = q.p.y; q.p = vec3(cos(r) * q.p.x, up + sin(r * 1. + .6) * 1.5, sin(r) * q.p.x * .72); }
  else if (q.kind > 6.5) { q.glow += .25 + .25 * sin(t * 2.2); }
  return q;
}
void main() {
  float i = floor(uP); float f = uP - i; Cube A = take(int(i)); Cube B = take(int(i) + 1);
  if (uP < 1. && A.kind < .5) A.s *= smoothstep(0., .03, uP); // in the hero the drawn logo stands here
  // every cube leaves in its own moment, travels on its own curve and lands square
  float t = clamp((f - aSeed.x * .42) / .58, 0., 1.); t = t * t * t * (t * (t * 6. - 15.) + 10.); float mid = sin(t * 3.14159265);
  vec3 p = mix(A.p, B.p, t); float s = mix(A.s, B.s, t) * (1. - .3 * mid); vec3 off = (aSeed.yzw - .5);
  p += mid * vec3(off.x * 3.4, off.y * 4.6 + 1.1, off.z * 4.4 + 1.6);
  vec3 axis = normalize(off + vec3(.001, .3, .12)); mat3 R = turn(axis, t * 6.2831853);
  if ((A.kind > .5 && A.kind < 1.5) || (B.kind > .5 && B.kind < 1.5) || A.kind > 6.5 || B.kind > 6.5) { float w = mix(A.kind > .5 && (A.kind < 1.5 || A.kind > 6.5) ? 1. : 0., B.kind > .5 && (B.kind < 1.5 || B.kind > 6.5) ? 1. : 0., t); R = R * turn(axis, w * (uTime * .35 + aSeed.y * 6.28) * uCalm); }
  float photoA = A.kind > 1.5 && A.kind < 2.5 ? 1. : 0.; float photoB = B.kind > 1.5 && B.kind < 2.5 ? 1. : 0.; vPhoto = mix(photoA, photoB, step(.5, t));
  vTurn = 0.;
  if (vPhoto > .5) { float order = mix(A.a, B.a, photoB * step(.5, t)); float u = clamp(uFlip * 2.1 - order * 1.1, 0., 1.); u = u * u * (3. - 2. * u); vTurn = step(.5, u); R = R * turn(vec3(1., 0., 0.), u * 6.2831853); p.z += sin(u * 3.14159) * .5; s *= mix(1., 1.135, uTight * (1. - mid)) ; }
  // cubes near the pointer lean out and light up, like the squares in the hero
  vec2 d = p.xy - uPointer.xy; float near = exp(-dot(d, d) / 1.9) * uPointerOn; p.z += near * 1.15; p.xy += normalize(d + .0001) * near * .22; float tilt = near * .5; R = turn(normalize(vec3(-d.y, d.x, .0001)), tilt) * R;
  s *= uIn * (1. + near * .12);
  vec3 local = R * (position * s); vWall = (p.xy + (position * s).xy - vec2(0., -.35)) / vec2(${WALL.size[0].toFixed(2)}, ${WALL.size[1].toFixed(3)}) + .5;
  vC = mix(A.c, B.c, t); vLight = mix(A.light, B.light, t); vGlow = mix(A.glow, B.glow, t) + near * .55 + mid * .16;
  vN = normalMatrix * (R * normal); vec4 mv = modelViewMatrix * vec4(p + local, 1.); vV = mv.xyz; gl_Position = projectionMatrix * mv; gl_Position.xy += uShift * gl_Position.w;
}`;

const FRAG = /* glsl */`
uniform sampler2D uShotA; uniform sampler2D uShotB; uniform float uShot; uniform float uFade;
varying vec3 vN; varying vec3 vV; varying vec3 vC; varying float vLight; varying float vGlow; varying float vPhoto; varying vec2 vWall; varying float vTurn;
void main() {
  vec3 n = normalize(vN); vec3 v = normalize(-vV); vec3 l = normalize(vec3(-.42, .72, .62)); vec3 base = vC;
  if (vPhoto > .5) { vec2 uv = clamp(vWall, .001, .999); vec3 a = texture2D(uShotA, uv).rgb; vec3 b = texture2D(uShotB, uv).rgb; base = mix(base, mix(a, b, vTurn), uShot); }
  float hemi = n.y * .5 + .5; float sun = max(dot(n, l), 0.);
  vec3 col = base * (mix(vec3(.17, .10, .42), vec3(.50, .58, .95), hemi) * (.45 + .55 * vLight) + vec3(1.05, 1., .96) * sun * vLight);
  float rim = pow(1. - max(dot(n, v), 0.), 3.5); col += rim * mix(vec3(.62, .16, 1.), vec3(.06, .72, 1.), n.x * .5 + .5) * .5;
  col += pow(max(dot(n, normalize(l + v)), 0.), 48.) * .32 * vLight; col += base * vGlow;
  if (vPhoto > .5) col = mix(col, base * (.94 + vGlow * .5), smoothstep(.55, .9, n.z) * uShot);
  float deep = smoothstep(-44., -24., vV.z); col = mix(vec3(.008, .003, .048), col, mix(.35, 1., deep));
  col = col / (1. + max(vec3(0.), col - .8) * .55);
  gl_FragColor = vec4(col, uFade);
  #include <colorspace_fragment>
}`;

/* A cube with softly rounded edges: 108 triangles. */
function softCube(r = 0.06) {
  const pos = []; const nor = []; const idx = []; const c = [-0.5, -0.5 + r, 0.5 - r, 0.5]; const lim = 0.5 - r;
  for (let axis = 0; axis < 3; axis += 1) for (const side of [-1, 1]) {
    const start = pos.length / 3; const u = (axis + 1) % 3; const v = (axis + 2) % 3;
    for (let j = 0; j < 4; j += 1) for (let i = 0; i < 4; i += 1) {
      const p = [0, 0, 0]; p[axis] = side * 0.5; p[u] = c[i] * side; p[v] = c[j]; const inner = p.map((x) => Math.max(-lim, Math.min(lim, x))); const n = p.map((x, k) => x - inner[k]); const len = Math.hypot(...n) || 1;
      n.forEach((x, k) => { nor.push(x / len); pos.push(inner[k] + (x / len) * r); });
      if (i < 3 && j < 3) { const a = start + j * 4 + i; idx.push(a, a + 1, a + 5, a, a + 5, a + 4); }
    }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint16Array(idx) };
}

const lerp = (a, b, t) => a + (b - a) * t; const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)); const smooth = (t) => t * t * (3 - 2 * t);
const idle = () => new Promise((r) => { (window.requestIdleCallback || ((f) => setTimeout(f, 16)))(r, { timeout: 120 }); });

/* names: the shapes in order. place(): where things are now, asked for on every frame. shots: addresses of client site pictures. */
export async function createStage({ canvas, names, font, shots = [], still = false, small = false, onShot }) {
  const gl = new WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'high-performance', stencil: false });
  hideWhileLost(canvas); gl.setClearColor(0x000000, 0); let dpr = Math.min(small ? 1.5 : 1.75, window.devicePixelRatio || 1); gl.setPixelRatio(dpr);
  const rows = names.length * ROWS; const data = new Float32Array(COUNT * rows * 4); const info = [];
  for (let k = 0; k < names.length; k += 1) { info.push(writeShape(names[k], k, data, font)); if (k < names.length - 1) await idle(); } // a little at a time, so nothing on the page waits
  const tex = new DataTexture(data, COUNT, rows, RGBAFormat, FloatType); tex.needsUpdate = true;
  const blank = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
  const box = softCube(); const geo = new InstancedBufferGeometry(); geo.setIndex(new BufferAttribute(box.idx, 1)); geo.setAttribute('position', new BufferAttribute(box.pos, 3)); geo.setAttribute('normal', new BufferAttribute(box.nor, 3));
  geo.instanceCount = COUNT; const seed = new Float32Array(COUNT * 4); for (let i = 0; i < seed.length; i += 1) { const x = Math.sin((i + 1) * 78.233) * 43758.5453; seed[i] = x - Math.floor(x); }
  geo.setAttribute('aSeed', new InstancedBufferAttribute(seed, 4));
  const u = { uData: { value: tex }, uP: { value: 0 }, uTime: { value: 0 }, uPointer: { value: new Vector3() }, uPointerOn: { value: 0 }, uShift: { value: new Vector2() }, uTight: { value: 1 }, uFlip: { value: 0 }, uIn: { value: still ? 1 : 0 }, uCalm: { value: 1 }, uShotA: { value: blank }, uShotB: { value: blank }, uShot: { value: 0 }, uFade: { value: 1 } };
  const mesh = new Mesh(geo, new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u })); mesh.frustumCulled = false;
  const scene = new Scene(); scene.add(mesh); const cam = new PerspectiveCamera(26, 1, 1, 90); cam.position.z = 30;
  let W = 1; let H = 1; const unit = () => H / (2 * cam.position.z * Math.tan((cam.fov * Math.PI) / 360)); // screen pixels per unit at the middle of the shape
  const size = () => { W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
  size();
  await gl.compileAsync(scene, cam).catch(() => {});

  /* Client pictures: loaded one after another, only when the website step is close. */
  const pics = []; let loading = false;
  const load = async () => {
    if (loading) return; loading = true;
    for (let i = 0; i < shots.length; i += 1) {
      try {
        const img = new Image(); img.crossOrigin = 'anonymous'; img.decoding = 'async'; img.src = shots[i].src; await img.decode();
        const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 640; const need = Math.min(img.width, img.height * 1.6); cv.getContext('2d').drawImage(img, 0, 0, need, need / 1.6, 0, 0, 1024, 640);
        const t = new Texture(cv); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 4; t.needsUpdate = true; pics.push({ t, i }); gl.initTexture(t);
        if (pics.length === 1) { u.uShotA.value = t; u.uShotB.value = t; onShot?.(i); }
      } catch { /* a picture that does not load is left out */ }
    }
  };

  let p = 0; let target = 0; let time = 0; let last = 0; let raf = 0; let on = false; let shot = 0; let hold = 0; let flip = -1; let slow = 0; let frames = 0; let dirty = true;
  const mouse = { x: 0, y: 0, on: 0, tx: 0, ty: 0, ton: 0 }; const inv = new Matrix4(); const near = new Vector3(); const far = new Vector3();
  let where = () => null; const cur = { x: 0, y: 0, k: 1 };

  const pose = (x) => { // x: story position, 0 is the hero
    const i = clamp(Math.floor(x), 0, names.length - 2); const t = smooth(clamp(x - i)); const a = POSE[names[i]]; const b = POSE[names[i + 1]];
    return { yaw: lerp(a.yaw, b.yaw, t), pitch: lerp(a.pitch, b.pitch, t), roll: lerp(a.roll || 0, b.roll || 0, t), fa: a.fit, fb: b.fit, i, t };
  };
  const frame = (now) => {
    if (!on) return; raf = requestAnimationFrame(frame); const real = Math.min(0.3, (now - last) / 1000 || 0.016); const dt = Math.min(0.05, real); last = now; if (!still) time += dt;
    const w = where(); if (!w) return;
    target = still ? Math.round(w.p) : w.p; if (w.show && u.uIn.value < 0.02) p = target; const before = p; p = still ? target : lerp(p, target, 1 - Math.exp(-real * 7)); if (Math.abs(p - target) < 0.0004) p = target;
    if (still && !dirty && before === p) return; dirty = false;
    if (Math.abs(p - names.indexOf('browser')) < 1.6) load();
    // hold each shape for a while, change in between
    const i = Math.min(names.length - 2, Math.floor(p)); const f = p - i; const q = i === 0 ? clamp((f - 0.04) / 0.8) : clamp((f - 0.24) / 0.54); u.uP.value = Math.min(names.length - 1.0001, i + q);
    const s = pose(i + q); const px = unit(); const boxOf = (k) => (w.boxes ? w.boxes[k] : k === 0 ? w.hero : w.box); const A = boxOf(s.i); const B = boxOf(s.i + 1);
    const fitOf = (bx, k, fit) => (k === 0 && !w.boxes ? bx.w / info[0].width : Math.min(bx.w / 10, bx.h / 8.6)) * fit;
    const k = lerp(fitOf(A, s.i, s.fa), fitOf(B, s.i + 1, s.fb), s.t) / px; cur.x = lerp(A.x, B.x, s.t); cur.y = lerp(A.y, B.y, s.t); mesh.scale.setScalar(k);
    u.uShift.value.set((cur.x / W) * 2 - 1, 1 - (cur.y / H) * 2);
    mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 9)); mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 9)); mouse.on = lerp(mouse.on, mouse.ton, 1 - Math.exp(-dt * 4));
    const lean = i === 0 ? smooth(clamp(q * 3)) : 1; const mx = (mouse.x - cur.x) / W; const my = (mouse.y - cur.y) / H;
    mesh.rotation.set(s.pitch + (Math.sin(time * 0.5) * 0.03 + my * 0.22 * mouse.on) * lean, s.yaw + (Math.sin(time * 0.38) * 0.07 + mx * 0.38 * mouse.on) * lean, s.roll);
    mesh.position.y = Math.sin(time * 0.8) * 0.1 * lean; mesh.updateMatrixWorld();
    // where the pointer touches the shape, in the shape's own space
    const nx = (mouse.x / W) * 2 - 1 - u.uShift.value.x; const ny = 1 - (mouse.y / H) * 2 - u.uShift.value.y; near.set(nx, ny, -1).unproject(cam); far.set(nx, ny, 1).unproject(cam); inv.copy(mesh.matrixWorld).invert(); near.applyMatrix4(inv); far.applyMatrix4(inv);
    const r = near.z / (near.z - far.z || 1); u.uPointer.value.set(near.x + (far.x - near.x) * r, near.y + (far.y - near.y) * r, 0); u.uPointerOn.value = mouse.on;
    // the sites on the browser change every few seconds, tile by tile
    if (pics.length) {
      u.uShot.value = Math.min(1, u.uShot.value + dt * 1.6);
      if (pics.length > 1 && !still && Math.abs(p - names.indexOf('browser')) < 0.5) {
        if (flip < 0) { hold += dt; if (hold > 3.6) { flip = 0; hold = 0; u.uShotA.value = pics[shot].t; u.uShotB.value = pics[(shot + 1) % pics.length].t; onShot?.(pics[(shot + 1) % pics.length].i); } }
        else { flip += dt / 1.7; if (flip >= 1) { shot = (shot + 1) % pics.length; u.uShotA.value = pics[shot].t; u.uShotB.value = pics[shot].t; flip = -1; } }
        u.uFlip.value = Math.max(0, flip);
      }
    }
    u.uTight.value = lerp(u.uTight.value, mouse.on > 0.5 && Math.abs(mx) < 0.3 ? 0.9 : 1, 0.1); u.uIn.value = still ? 1 : clamp(u.uIn.value + dt * (w.show === false ? -3 : 1.4) + (w.now ? 1 : 0)); u.uTime.value = time; u.uCalm.value = still ? 0 : 1;
    gl.render(scene, cam);
    // a slow device gets fewer pixels, not fewer frames
    if (!still && frames < 400 && real < 0.2) { frames += 1; slow = lerp(slow, dt, 0.06); if (frames > 50 && slow > 0.026 && dpr > 0.8) { dpr = Math.max(0.75, dpr * 0.78); gl.setPixelRatio(dpr); size(); frames = 0; slow = 0; } }
  };
  return {
    names, resize() { size(); dirty = true; },
    get seen() { return u.uIn.value; },
    follow(fn) { where = fn; },
    play(yes) { if (yes === on) return; on = yes; cancelAnimationFrame(raf); if (on) { last = performance.now(); dirty = true; raf = requestAnimationFrame(frame); } },
    pointer(x, y, yes) { mouse.tx = x; mouse.ty = y; if (yes && !mouse.ton && mouse.on < 0.02) { mouse.x = x; mouse.y = y; } mouse.ton = yes ? 1 : 0; },
    destroy() { on = false; cancelAnimationFrame(raf); pics.forEach((x) => x.t.dispose()); tex.dispose(); blank.dispose(); geo.dispose(); mesh.material.dispose(); gl.dispose(); gl.forceContextLoss(); },
  };
}
