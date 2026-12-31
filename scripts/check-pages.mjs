/* What search engines read on every page of a running site: about half a minute, needs only Node (used by the GitHub workflow).
   Opens each address of the sitemap and checks its answer, title, description, canonical, headings, pictures, structured data and links.
   CHECK_URL=https://www.nextgenagency.co node scripts/check-pages.mjs checks the live site. */
import { writeFileSync } from 'node:fs';

const base = (process.env.CHECK_URL || 'http://127.0.0.1:3000').replace(/\/$/, ''); const out = []; const say = (s) => { console.log(s); out.push(s); };
for (let i = 0; i < 40; i += 1) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }
const get = async (path) => { for (let i = 0; ; i += 1) { try { const r = await fetch(base + path, { signal: AbortSignal.timeout(30000) }); return { status: r.status, html: await r.text() }; } catch (e) { if (i > 1) return { status: 0, html: '', error: e.message }; } } };
const each = async (list, n, fn) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
const plain = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();

const locs = [...(await get('/sitemap.xml')).html.matchAll(/<loc>([^<]+)/g)].map((m) => plain(m[1])); const host = locs.length ? new URL(locs[0]).origin : '';
const pages = [...new Set(locs.map((u) => new URL(u).pathname))]; const rows = []; const links = new Map(); let bad = 0; const fail = (path, what) => { bad += 1; say(`FAIL ${path}: ${what}`); };
if (pages.length < 40) fail('/sitemap.xml', `only ${pages.length} pages`);
if (locs.some((u) => new URL(u).origin !== host)) fail('/sitemap.xml', 'more than one site address');
await each(pages, 8, async (path) => {
  const { status, html, error } = await get(path); if (status !== 200) return fail(path, `answers ${status} ${error || ''}`);
  const body = html.replace(/<script[\s\S]*?<\/script>/g, ''); const one = (re) => plain(html.match(re)?.[1]);
  const title = one(/<title>([^<]*)/); const text = one(/<meta name="description" content="([^"]*)/); const canonical = one(/<link rel="canonical" href="([^"]*)/);
  rows.push({ path, title, text });
  if (title.length < 20 || title.length > 65) fail(path, `title has ${title.length} characters: ${title}`);
  if (text.length < 70 || text.length > 165) fail(path, `description has ${text.length} characters: ${text}`);
  if (!canonical || new URL(canonical).pathname !== path || new URL(canonical).origin !== host) fail(path, `canonical is ${canonical || 'missing'}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail(path, 'is in the sitemap but asks not to be indexed');
  if (!/<meta property="og:image" content="http/.test(html)) fail(path, 'has no picture for sharing');
  const heads = [...body.matchAll(/<h([1-6])[\s>]([\s\S]*?)<\/h\1>/g)].map((m) => [Number(m[1]), plain(`<h${m[2]}`)]);
  if (heads.filter(([n]) => n === 1).length !== 1) fail(path, `${heads.filter(([n]) => n === 1).length} main headings`);
  const jump = heads.findIndex(([n], i) => i && n > heads[i - 1][0] + 1); if (jump > 0) fail(path, `heading level jumps to h${heads[jump][0]} at "${heads[jump][1].slice(0, 50)}"`);
  const noAlt = [...body.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\salt=/.test(m[0])); if (noAlt.length) fail(path, `${noAlt.length} pictures without alt`);
  const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]; if (!data.length) fail(path, 'no structured data');
  data.forEach((m) => { try { JSON.parse(m[1]); } catch (e) { fail(path, `structured data: ${e.message}`); } });
  [...body.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)].forEach((m) => { const to = m[1].replace(/&amp;/g, '&'); if (!to.startsWith('//') && !links.has(to)) links.set(to, path); });
});
for (const key of ['title', 'text']) { const seen = {}; rows.forEach((r) => (seen[r[key]] ||= []).push(r.path)); Object.entries(seen).filter(([, v]) => v.length > 1).forEach(([k, v]) => fail(v.join(', '), `same ${key === 'text' ? 'description' : key}: ${k.slice(0, 80)}`)); }
const other = [...links.keys()].filter((x) => !pages.includes(x)); await each(other, 8, async (path) => { const { status } = await get(path); if (status !== 200) fail(path, `link on ${links.get(path)} answers ${status}`); });
const alone = pages.filter((p) => p !== '/' && !links.has(p)); say(`${alone.length} pages that no other page links to${alone.length ? `: ${alone.slice(0, 12).join(', ')}` : ''}`);
say(`${pages.length} pages and ${other.length} other links checked on ${host}, ${bad} problem(s)`);
writeFileSync('pages.txt', `${out.join('\n')}\n\n${rows.sort((a, b) => (a.path < b.path ? -1 : 1)).map((r) => `${r.path}\n  ${r.title}\n  ${r.text}`).join('\n')}\n`); process.exit(bad ? 1 : 0);
