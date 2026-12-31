import { project, onMap } from './client-map';
import { findPlace, readPoint } from './places';
import { cropped } from './img';

/* Projects with a city: pins on the map, and the ones outside North America as a list. */
export function mapOf(projects) {
  const pins = []; const away = [];
  for (const p of projects) {
    if (!p.location) continue;
    const at = readPoint(p.mapPoint) || findPlace(p.location); const xy = at && project(...at);
    const one = { slug: p.slug, title: p.title, city: p.location };
    if (xy && onMap(xy)) pins.push({ ...one, x: Math.round(xy[0]), y: Math.round(xy[1]), img: /^(https:\/\/res\.cloudinary|\/work-shots\/)/.test(p.scrollImage || '') ? cropped(p.scrollImage, 448, 280) : '' });
    else away.push(one);
  }
  // Clients in one city stand next to each other instead of on top of each other.
  const steps = []; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) steps.push([a * 16, b * 16]);
  steps.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  pins.forEach((p, i) => { const free = steps.find(([a, b]) => !pins.slice(0, i).some((q) => Math.abs(q.x - p.x - a) < 15.5 && Math.abs(q.y - p.y - b) < 15.5)); if (free) { p.x += free[0]; p.y += free[1]; } });
  return { pins, away };
}
