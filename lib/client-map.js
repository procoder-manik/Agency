/* The client map: North America in an Albers equal-area projection, as used on printed maps of the US. */
const R = Math.PI / 180; const P1 = 29.5 * R; const P2 = 49 * R; const LAT0 = 39 * R; const LNG0 = -96 * R;
const N = (Math.sin(P1) + Math.sin(P2)) / 2; const C = Math.cos(P1) ** 2 + 2 * N * Math.sin(P1);
const rho = (lat) => Math.sqrt(C - 2 * N * Math.sin(lat)) / N; const RHO0 = rho(LAT0);
export const MAP = { w: 1000, h: 640 };
const K = 1180; const X0 = 500; const Y0 = 372;
export function project(lat, lng) { const t = N * (lng * R - LNG0); const r = rho(lat * R); return [X0 + K * r * Math.sin(t), Y0 - K * (RHO0 - r * Math.cos(t))]; }
export const onMap = ([x, y]) => x > 12 && x < MAP.w - 12 && y > 12 && y < MAP.h - 12;

/* The land itself, as dots, is public/brand/land.svg. */
