/* Speed, SEO and accessibility scores of a running site, measured with Lighthouse (used by the GitHub workflow).
   Writes speed.txt. Fails only on what a slow test machine cannot cause: SEO, accessibility and layout jumps. */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

/* What the main thread really did, by kind of work (its own time only). */
function work(dir) {
  const file = readdirSync(dir).find((f) => /trace\.json$/.test(f)); if (!file) return '';
  const ev = JSON.parse(readFileSync(`${dir}/${file}`, 'utf8')).traceEvents; const main = ev.filter((e) => e.name === 'thread_name' && e.args?.name === 'CrRendererMain').map((e) => `${e.pid}:${e.tid}`);
  const by = {}; ev.filter((e) => e.ph === 'X' && e.dur).forEach((e) => { const k = `${e.pid}:${e.tid}`; if (main.includes(k)) (by[k] ||= []).push(e); });
  const list = Object.values(by).sort((a, b) => b.length - a.length)[0] || []; const own = {}; const stack = [];
  list.sort((a, b) => a.ts - b.ts || b.dur - a.dur).forEach((e) => { while (stack.length && stack.at(-1).ts + stack.at(-1).dur <= e.ts) stack.pop(); if (stack.length) own[stack.at(-1).name].t -= e.dur; (own[e.name] ||= { t: 0, n: 0 }).t += e.dur; own[e.name].n += 1; stack.push(e); });
  return Object.entries(own).sort((a, b) => b[1].t - a[1].t).slice(0, 14).map(([k, v]) => `${k} ${Math.round(v.t / 1000)} (${v.n})`).join(', ');
}

const base = process.env.CHECK_URL || 'http://127.0.0.1:3000'; const out = []; let bad = 0; const say = (s) => { console.log(s); out.push(s); };
const once = (path, extra) => { execFileSync('npx', ['lighthouse', base + path, '-GA', '--quiet', '--output=json', '--output-path=lh.json', '--only-categories=performance,accessibility,best-practices,seo', '--chrome-flags=--headless=new --no-sandbox --ignore-certificate-errors', ...extra], { stdio: ['ignore', 'ignore', 'inherit'], timeout: 90000 }); return readFileSync('lh.json', 'utf8'); };
// The test browser sometimes hangs on a shared machine, so a run that gave no result at all is tried again, three times at most. A low score is never tried again here.
const measure = (path, extra) => { for (let n = 1; ; n += 1) { try { return once(path, extra); } catch (e) { say(`   ${path}: try ${n} gave no result (${e.signal || e.code || `exit ${e.status}`})`); if (n === 3) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000); } } };
for (let i = 0; i < 40; i += 1) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }
/* Every kind of page, on a phone and on a computer. The workflow gives each machine its own part (GROUP of GROUPS), so all of it takes about a minute. */
const PAGES = [['home', '/'], ['services', '/services'], ['service', '/services/web-development'], ['small service', '/services/brand-identity'], ['portfolio', '/portfolio'], ['project', '/portfolio/jslaw'], ['case studies', '/case-studies'], ['case study', '/case-studies/any-temp-hvac-website-addison-chicago-suburbs'], ['pricing', '/pricing'],
  ['contact', '/contact'], ['blog', '/blog'], ['article', '/blog/who-owns-your-domain-and-logins'], ['about', '/about'], ['platform', '/wix-design'], ['faq', '/faq'], ['help', '/help'], ['places', '/service-areas'], ['place page', '/service-areas/website-design-for-dentists-in-new-york']];
const group = Number(process.env.GROUP || 0); const groups = Number(process.env.GROUPS || 9);
const jobs = PAGES.filter((_, i) => i % groups === group).flatMap(([name, path]) => [[`${name}, phone`, path, []], [`${name}, computer`, path, ['--preset=desktop']]]);
const perf = (raw) => JSON.parse(raw).categories.performance.score;
for (const [name, path, extra] of jobs) {
  try {
    const runs = [measure(path, extra)];
    // one run on a shared machine can be unlucky: below 95 it is measured twice more and the middle one counts
    if (perf(runs[0]) < 0.95) for (let i = 0; i < 2; i += 1) runs.push(measure(path, extra));
    if (name === 'home, phone') say(`   main thread, ms (times): ${work('latest-run')}`);
    runs.sort((x, y) => perf(x) - perf(y)); writeFileSync('lh.json', runs[runs.length >> 1]); if (runs.length > 1) say(`${name}, three runs: ${runs.map((x) => Math.round(perf(x) * 100)).join(', ')}`);
    const r = JSON.parse(readFileSync('lh.json', 'utf8')); const score = Object.fromEntries(Object.entries(r.categories).map(([k, c]) => [k, Math.round(c.score * 100)])); const val = (id) => r.audits[id]?.displayValue || '-';
    say(`SCORE ${name}: ${Object.entries(score).map(([k, v]) => `${k} ${v}`).join(', ')}`);
    say(`   first paint ${val('first-contentful-paint')}, largest paint ${val('largest-contentful-paint')}, blocked ${val('total-blocking-time')}, jumps ${val('cumulative-layout-shift')}, size ${val('total-byte-weight')}`);
    const low = Object.values(r.audits).filter((a) => a.score !== null && a.score < 0.9 && !['informative', 'notApplicable', 'manual', 'error'].includes(a.scoreDisplayMode));
    low.forEach((a) => say(`   - ${a.id}: ${a.title} ${a.displayValue || ''} ${(a.details?.items || []).slice(0, 4).map((x) => x.node?.selector || x.url || '').filter(Boolean).join(' | ').slice(0, 400)}`));
    const rows = (id) => r.audits[id]?.details?.items || []; const node = (x) => x?.node?.snippet?.slice(0, 160) || '';
    say(`   largest element: ${rows('largest-contentful-paint-element').flatMap((x) => x.items || []).map((x) => node(x) || (x.phase && `${x.phase} ${Math.round(x.timing)}`)).filter(Boolean).join(' | ')}`);
    say(`   first files, KB: ${rows('network-requests').filter((x) => x.transferSize > 3000).sort((a, b) => a.networkRequestTime - b.networkRequestTime).slice(0, 26).map((x) => `${String(x.url).split('/').pop().slice(0, 22)} ${Math.round(x.transferSize / 1024)} (${String(x.priority)[0]}${x.protocol === 'h2' ? '' : ` ${x.protocol}`})`).join(', ')}`);
    say(`   work: ${rows('mainthread-work-breakdown').map((x) => `${x.groupLabel} ${Math.round(x.duration)}`).join(', ')}`);
    say(`   long tasks: ${rows('long-tasks').slice(0, 8).map((x) => `${Math.round(x.duration)} ms at ${Math.round(x.startTime)} ${String(x.url).split('/').pop()}`).join(' | ')}`);
    say(`   console: ${rows('errors-in-console').slice(0, 5).map((x) => `${x.source} ${x.description} ${x.sourceLocation?.url || ''}`.slice(0, 220)).join(' | ')}`);
    say(`   contrast: ${rows('color-contrast').slice(0, 14).map((x) => `${(x.node?.nodeLabel || '').slice(0, 30)} [${(x.node?.explanation || '').match(/contrast of [\d.]+ \([^)]*\)/)?.[0] || ''}]`).join(' | ')}`);
    if (score.seo < 95 || score.accessibility < 95 || (r.audits['cumulative-layout-shift']?.numericValue || 0) > 0.1) { bad += 1; say('   FAIL: too low'); }
  } catch (e) { bad += 1; say(`${name}: could not be measured, ${e.message.slice(0, 200)}`); }
}
writeFileSync('speed.txt', `${out.join('\n')}\n`); process.exit(bad ? 1 : 0);
