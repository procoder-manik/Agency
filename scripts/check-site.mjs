/* Quick end-to-end check of a running site with an empty database (used by the GitHub workflow).
   Signs in, loads the starter content, opens the main pages, makes a pitch website and takes screenshots. */
import { appendFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const base = process.env.CHECK_URL || 'http://127.0.0.1:3000';
const shots = 'check-shots'; mkdirSync(shots, { recursive: true });
const problems = []; const check = (ok, what) => { const line = `${ok ? 'ok  ' : 'FAIL'} ${what}`; console.log(line); appendFileSync(`${shots}/report.txt`, `${line}\n`); if (!ok) problems.push(what); };

for (let i = 0; i < 40; i++) { try { if ((await fetch(`${base}/api/health`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }

const login = await fetch(`${base}/api/admin/auth`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }) });
const cookie = (login.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; ');
check(login.ok && cookie, `admin sign-in (${login.status})`);
const api = async (path, method = 'GET', body) => { const r = await fetch(base + path, { method, headers: { 'content-type': 'application/json', cookie }, body: body && JSON.stringify(body) }); return { status: r.status, json: await r.json().catch(() => ({})) }; };
check((await fetch(`${base}/api/admin/projects`)).status === 401, 'admin API refuses visitors');
const seed = await api('/api/admin/seed', 'POST'); check(seed.status === 200, `starter content ${JSON.stringify(seed.json.added || seed.json).slice(0, 400)}`);
const health = await (await fetch(`${base}/api/health`)).json(); check(health.database === 'connected', 'database connected');

const pitch = await api('/api/admin/pitch-sites', 'POST', { name: 'Check Plumbing', slug: 'check-plumbing', client: 'Check Plumbing', html: '<!doctype html><html><head><title>Check Plumbing</title></head><body><h1>Check Plumbing, Houston</h1></body></html>', published: true, showcase: true });
check(pitch.status < 300, `pitch website created (${pitch.status}) ${pitch.json.error || ''}`);

// Every service and a few projects are opened twice: the second visit is served from the page cache.
const svc = (await api('/api/admin/services')).json; const list = (Array.isArray(svc) ? svc : svc.items || svc.rows || []).map((x) => `/services/${x.slug}`);
for (const p of [...list, ...list, '/portfolio/jslaw', '/portfolio/jslaw', '/portfolio/nuevo-dental', '/case-studies/js-law-consultations-around-the-clock', '/checkout/business-site']) { const r = await fetch(base + p); check(r.status === 200, `${r.status} ${p}`); }

const pages = ['/', '/services', '/services/web-development', '/services/ai-automation', '/portfolio', '/portfolio/storeganise', '/case-studies', '/pricing', '/blog', '/blog/who-owns-your-domain-and-logins', '/blog/who-owns-your-domain-and-logins/bn', '/blog/category/seo', '/apps', '/about', '/platforms', '/nextjs-development', '/local-seo', '/faq', '/help', '/contact', '/service-areas', '/privacy-policy', '/check-plumbing', '/sitemap.xml', '/robots.txt', '/llms.txt', '/og'];
for (const p of pages) {
  const r = await fetch(base + p); const t = await r.text();
  check(r.status === 200, `${r.status} ${p}`);
  const name = t.replace(/(>|\\u003e)Manik Hossain(<|\\u003c)/g, '').replace(/manikhossain\.in|manik-portfolio|procoder-manik|pro-coder-manik|ProCoderManik|pro_coder_manik|developermanikhossain/g, '').match(/.{0,40}Manik.{0,40}/);
  if (name && p !== '/og') check(false, `personal name on ${p}: ${name[0]}`);
}
for (const [from, to] of [['/work', '/portfolio'], ['/privacy', '/privacy-policy'], ['/resume', '/about']]) { const r = await fetch(base + from, { redirect: 'manual' }); check(r.status === 308 && (r.headers.get('location') || '').endsWith(to), `${from} moved to ${to}`); }

// A new project joins the home page slider by itself, and its switch takes it out again.
const inSlider = async (name, want) => { for (let i = 0; i < 8; i++) { const t = await (await fetch(base + '/')).text(); if (t.includes(`wall-name">${name}<`) === want) return true; await new Promise((r) => setTimeout(r, 1000)); } return false; };
check(await inSlider('Status Salon', true), 'slider shows the saved projects');
check(await inSlider('Pioneer Therapy', false), 'Pioneer Therapy is not in the slider');
const fresh = await api('/api/admin/projects', 'POST', { title: 'Slider Check Cafe', scrollImage: '/brand/og.png', published: true });
check(fresh.status < 300 && await inSlider('Slider Check Cafe', true), `a new project joins the slider (${fresh.status}) ${fresh.json.error || ''}`);
if (fresh.json.item) {
  const off = await api(`/api/admin/projects/${fresh.json.item._id}`, 'PATCH', { action: 'quick', onWall: false });
  check(off.status === 200 && await inSlider('Slider Check Cafe', false), 'the slider switch takes it out');
  await api(`/api/admin/projects/${fresh.json.item._id}?mode=permanent`, 'DELETE');
}

const front = await (await fetch(base + '/')).text();
check(!front.includes('hello@manikhossain.in') && front.includes('hello@nextgenagency.co'), 'the home page shows the new email address');
{ // The client sites: real pictures only, the right categories, every picture present.
  const all = (await api('/api/admin/projects?limit=300')).json; const rows = (Array.isArray(all) ? all : all.items || all.rows || []);
  check(rows.length >= 90, `${rows.length} projects saved`);
  const fake = rows.filter((p) => p.published && /^\/seed\//.test(p.scrollImage || '')); check(!fake.length, `no drawn screenshots left ${fake.map((p) => p.slug)}`);
  const own = rows.filter((p) => /^\/work-shots\//.test(p.scrollImage || '')); const bad = [];
  await Promise.all(own.flatMap((p) => [p.scrollImage, p.scrollImage.replace('.webp', '-top.webp')]).map(async (u) => { const r = await fetch(base + u, { method: 'HEAD' }); if (r.status !== 200) bad.push(u); }));
  check(own.length >= 85 && !bad.length, `${own.length} projects use our own screenshots ${bad}`);
  for (const [slug, text] of [['fino-for-men', 'Shopify'], ['reset-counselling', 'Duda'], ['uk-home-detox', 'WordPress'], ['developer-portfolio', 'manikhossain.in']]) { const r = await fetch(`${base}/portfolio/${slug}`); const t = await r.text(); check(r.status === 200 && t.includes(text), `/portfolio/${slug} shows ${text}`); }
}
check(!/<div hidden id="S:/.test(front), 'every section stands in its own place in the HTML');
for (const id of ['before-after', 'website-check', 'assistant']) check(!front.includes(`id="${id}"`), `the section ${id} is gone`);
for (const id of ['your-plan', 'concepts', 'clients', 'your-style', 'missed-calls']) check(front.includes(`id="${id}"`), `home has the section ${id}`);
{ // The brand story: every step is in the HTML, with links to its services, and search engines get the same list.
  for (const id of ['day-one', 'identity', 'website', 'search', 'marketing', 'automation', 'care', 'whole']) check(front.includes(`id="step-${id}"`), `the story has the step ${id}`);
  for (const x of ['brand-identity', 'google-business-profile', 'ai-search-visibility']) check(front.includes(`href="/services/${x}"`), `the story links to ${x}`);
  check(/"@type":"ItemList"/.test(front), 'the services are in the structured data');
}
for (const s of ['saltmarket', 'little-molar', 'northlight', 'ironclock', 'fern-and-fuse', 'dunmore-law']) for (const x of ['html', 'webp']) { const r = await fetch(`${base}/concepts/${s}.${x}`); check(r.status === 200, `${r.status} /concepts/${s}.${x}`); }

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const run = async (name, path, { w = 1366, h = 860, full = false, theme = 'dark', auth = false, wait = 1800, to = '', act } = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: full ? 'reduce' : 'no-preference', isMobile: w < 600 });
  if (auth) await ctx.addCookies(cookie.split('; ').map((c) => { const i = c.indexOf('='); return { name: c.slice(0, i), value: c.slice(i + 1), url: base }; }));
  await ctx.addInitScript((t) => { try { localStorage.setItem('theme', t); } catch {} }, theme); const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(e.message.slice(0, 200)));
  await page.goto(base + path, { waitUntil: 'load' }); await page.waitForTimeout(wait);
  if (full) { await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); }); await page.waitForTimeout(900); }
  if (to && path === '/') await page.waitForFunction(() => !document.documentElement.hasAttribute('data-fresh'), null, { timeout: 12000 }).catch(() => check(false, `${name}: the lower sections were not laid out`));
  if (to) { await page.evaluate((q) => document.querySelector(q)?.scrollIntoView({ behavior: 'instant' }), to); await page.waitForTimeout(2200); }
  if (act) { try { await act(page); } catch (e) { check(false, `${name}: ${e.message.slice(0, 200)}`); } await page.waitForTimeout(900); }
  check(!errs.length, `no script errors on ${path} (${name}) ${errs.join(' | ')}`);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); check(over <= 1, `${name} fits the screen width (${over}px over)`);
  await page.screenshot({ path: `${shots}/${name}.jpg`, type: 'jpeg', quality: 70, fullPage: full });
  if (path === '/contact') { const f = await page.locator('iframe[title="Book a call on Calendly"]').getAttribute('src').catch(() => ''); check(/calendly\.com/.test(f || ''), 'booking calendar is on the contact page'); await page.getByRole('button', { name: 'Send a message' }).click(); await page.waitForTimeout(500); await page.screenshot({ path: `${shots}/${name}-message.jpg`, type: 'jpeg', quality: 70 }); }
  await ctx.close();
};
await run('home-dark', '/', { full: true });
for (const [n, at] of [['wall', '.wall'], ['journey', '.jr'], ['process', '#process'], ['finder', '#pricing'], ['posts', '#blog'], ['closing', '#contact']]) await run(`home-${n}`, '/', { h: 900, w: 1440, theme: 'light', to: at });
const steps = async (page, name) => { // walks through the story and photographs each step
  await page.mouse.move(300, 300); await page.evaluate(() => window.scrollTo({ top: 20, behavior: 'instant' }));
  await page.waitForFunction(() => document.querySelector('[data-story]')?.dataset.stage === 'on', null, { timeout: 15000 }); check(true, `${name}: the 3D stage is on`);
  for (const id of ['identity', 'website', 'search', 'marketing', 'whole']) { await page.evaluate((x) => { const e = document.querySelector(`#step-${x}`); window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY + 90, behavior: 'instant' }); }, id); await page.waitForTimeout(2600); await page.screenshot({ path: `${shots}/${name}-${id}.jpg`, type: 'jpeg', quality: 70 }); }
};
await run('story', '/', { w: 1440, h: 860, theme: 'light', act: (p) => steps(p, 'story') });
await run('story-tablet', '/', { w: 820, h: 1180, theme: 'light', act: (p) => steps(p, 'story-tablet') });
await run('story-mobile', '/', { w: 390, h: 664, theme: 'light', act: (p) => steps(p, 'story-mobile') });
{ // A phone: going back to the home page returns to the place the visitor left.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await ctx.newPage(); await p.goto(base, { waitUntil: 'load' });
  await p.waitForFunction(() => !document.documentElement.hasAttribute('data-fresh'), null, { timeout: 12000 }).catch(() => {});
  await p.evaluate(() => document.querySelector('#clients').scrollIntoView({ behavior: 'instant' })); await p.waitForTimeout(2500);
  const place = () => p.evaluate(() => Math.round(document.querySelector('#clients').getBoundingClientRect().top)); const left = await place();
  for (let i = 1; i <= 3; i += 1) { await p.goto(`${base}/faq`, { waitUntil: 'load' }); await p.goBack({ waitUntil: 'load' }); await p.waitForTimeout(2500); const back = await place(); check(Math.abs(back - left) < 160, `going back keeps the place on a phone, time ${i} (${left}, then ${back})`); }
  await ctx.close();
}
const ACTS = {
  'your-plan': async (p) => {
    await p.getByText('A logo and colours we use everywhere').click(); await p.getByText('A website we are happy to show').click(); check(await p.getByRole('heading', { name: 'Get found on Google and Maps' }).isVisible(), 'the plan shows the next step');
    await p.getByRole('button', { name: 'Send this plan to us' }).click(); await p.locator('#your-plan input[name="name"]').fill('Check Person'); await p.locator('#your-plan input[name="email"]').fill('check@example.com'); await p.getByRole('button', { name: 'Send my plan' }).click(); await p.locator('#your-plan [role="status"]').waitFor({ timeout: 8000 }); check(true, 'the plan can be sent');
  },
  concepts: async (p) => { await p.getByRole('button', { name: /Ironclock/ }).hover(); await p.waitForTimeout(300); check(await p.getByLabel(/the Ironclock concept, opens in a new tab/).isVisible(), 'pointing at a concept shows it'); },
  clients: async (p) => { await p.locator('#clients .cm-list a').nth(6).hover(); },
  'your-style': async (p) => { await p.getByLabel('Business name').fill('Rahman Dental'); await p.getByRole('button', { name: 'Clinic', exact: true }).click(); await p.getByRole('button', { name: 'Friendly', exact: true }).click(); await p.getByRole('button', { name: 'Forest', exact: true }).click(); },
  'missed-calls': async (p) => { await p.locator('#mc-0').fill('12'); },
};
for (const [id, act] of Object.entries(ACTS)) { const to = `#${id}`; await run(`new-${id}`, '/', { h: 1000, w: 1440, theme: 'light', to, act }); await run(`new-${id}-mobile`, '/', { h: 1500, w: 390, theme: 'light', to, act: id === 'clients' || id === 'concepts' ? undefined : act }); }
for (const s of ['saltmarket', 'little-molar', 'northlight', 'ironclock', 'fern-and-fuse', 'dunmore-law']) await run(`concept-${s}-mobile`, `/concepts/${s}.html`, { h: 1300, w: 390, wait: 1200 });
await run('home-journey-mid', '/', { h: 900, w: 1440, theme: 'light', to: '.jr-step:nth-child(4)' });
await run('home-process-mid', '/', { h: 900, w: 1440, theme: 'light', to: '#process li:nth-child(2)' });
await run('home-journey-mobile', '/', { w: 390, h: 844, theme: 'light', to: '.jr-step:nth-child(2)' });
await run('home-process-mobile', '/', { w: 390, h: 844, theme: 'light', to: '#process li:nth-child(3)' });
await run('post', '/blog/who-owns-your-domain-and-logins', { theme: 'light', full: true });
await run('post-bn', '/blog/who-owns-your-domain-and-logins/bn', { theme: 'light', h: 1700 });
await run('post-bn-mobile', '/blog/who-owns-your-domain-and-logins/bn', { w: 390, h: 844, theme: 'light' });
await run('faq', '/faq', { theme: 'light', h: 1200 });
await run('help', '/help', { theme: 'light', h: 1300 });
await run('apps', '/apps', { theme: 'light', full: true });
await run('pricing-full', '/pricing', { theme: 'light', w: 1440, full: true });
await run('admin-post', '/admin/posts', { auth: true, theme: 'light', wait: 3000 });
await run('home-light', '/', { theme: 'light' });
await run('home-mobile', '/', { w: 390, h: 844, theme: 'light' });
await run('home-mobile-full', '/', { w: 390, h: 844, theme: 'light', full: true });
await run('home-full', '/', { w: 1440, h: 900, theme: 'light', full: true });
await run('blog', '/blog', { theme: 'light', full: true });
await run('checkout', '/checkout/business-site', { theme: 'light', h: 1200 });
await run('services', '/services', { theme: 'light', full: true });
await run('service', '/services/web-development', { full: true });
await run('portfolio', '/portfolio', { theme: 'light', full: true });
await run('project', '/portfolio/storeganise', { h: 1300 });
await run('cases', '/case-studies', { h: 1500 });
await run('home-cases', '/', { h: 1500, to: '#case-studies' });
await run('pricing', '/pricing', { h: 1200, theme: 'light' });
await run('about', '/about', { theme: 'light', full: true });
await run('platforms', '/platforms', { theme: 'light', full: true });
await run('contact', '/contact', { h: 1300, theme: 'light', wait: 6000 });
await run('pitch', '/check-plumbing');
await run('admin', '/admin', { auth: true, h: 1100, theme: 'light', wait: 3500 });
await run('admin-pitch', '/admin/pitch-sites', { auth: true, theme: 'light', wait: 3000 });
await run('admin-projects', '/admin/projects', { auth: true, theme: 'light', wait: 3000 });
await run('admin-login', '/admin/login', { theme: 'light' });
await browser.close();
console.log(problems.length ? `\n${problems.length} problem(s)` : '\nAll checks passed.');
process.exit(problems.length ? 1 : 0);
