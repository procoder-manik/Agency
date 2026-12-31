/* The small upload zip leaves out the client screenshots (25 MB). This brings the missing ones back before a build.
   With every picture in place (a git checkout) it does nothing. It never stops a build: what it cannot fetch,
   next.config.mjs forwards to the copy in SHOTS_SITE. */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = [`https://raw.githubusercontent.com/procoder-manik/Agency/${process.env.SHOTS_REF || 'main'}/public`, 'https://agency-pink-nine.vercel.app'];
try {
  const text = ['lib/agency-content.js', 'lib/agency-catalogue.js'].map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
  const all = [...new Set(text.match(/\/work-shots\/[\w-]+\.webp/g) || [])].flatMap((p) => [p, p.replace('.webp', '-top.webp'), p.replace('.webp', '-card.webp')]);
  const todo = all.filter((p) => !existsSync(join(root, 'public', p))); const missed = []; const want = todo.length; const end = Date.now() + 240000;
  mkdirSync(join(root, 'public/work-shots'), { recursive: true });
  const get = async (p) => {
    for (const base of from) {
      try {
        const r = await fetch(base + p, { signal: AbortSignal.timeout(20000) }); const b = Buffer.from(await r.arrayBuffer());
        if (!r.ok || b.toString('latin1', 8, 12) !== 'WEBP' || b.length !== b.readUInt32LE(4) + 8) continue; // only a complete webp picture
        const to = join(root, 'public', p); writeFileSync(`${to}.part`, b); renameSync(`${to}.part`, to); return;
      } catch {}
    }
    missed.push(p);
  };
  await Promise.all(Array.from({ length: 8 }, async () => { while (todo.length && Date.now() < end) await get(todo.shift()); }));
  if (want) console.log(`[shots] ${want - missed.length - todo.length} of ${want} client screenshots fetched${missed.length ? `, not: ${missed.slice(0, 5)}` : ''}`);
} catch (e) { console.log('[shots] skipped:', e.message); }
process.exit(0);
