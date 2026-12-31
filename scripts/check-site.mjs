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

// Landing pages (Admin > Landing pages): one in English and one in Bangla, with the parts that are fetched only where they are shown.
for (const lang of ['en', 'bn']) {
  const r = await api('/api/admin/landings', 'POST', { name: `Check App ${lang}`, slug: `check-app-${lang}`, lang, published: true, headline: 'An app for checking', subheadline: 'One line about it',
    steps: [{ title: 'First step', text: 'Open it' }, { title: 'Second step', text: 'Use it' }], showcases: [{ title: 'Notes from a meeting', visual: 'meeting', tone: 'dark', meetingTitle: 'Weekly call', meetingItems: 'Decision: go\nTask: write it down' }] });
  const t = await (await fetch(`${base}/check-app-${lang}`)).text();
  check(r.status < 300 && t.includes('Second step') && t.includes('Notes from a meeting'), `landing page in ${lang} (${r.status}) ${r.json.error || ''}`);
}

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
for (const [from, to] of [['/local-seo', '/services/local-seo'], ['/ai-chatbot-development', '/services/ai-chatbot'], ['/work', '/portfolio'], ['/privacy', '/privacy-policy'], ['/resume', '/about']]) { const r = await fetch(base + from, { redirect: 'manual' }); check(r.status === 308 && (r.headers.get('location') || '').endsWith(to), `${from} moved to ${to}`); }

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
  await Promise.all(own.flatMap((p) => [p.scrollImage, p.scrollImage.replace('.webp', '-top.webp'), p.scrollImage.replace('.webp', '-card.webp')]).map(async (u) => { const r = await fetch(base + u, { method: 'HEAD' }); if (r.status !== 200) bad.push(u); }));
  check(own.length >= 85 && !bad.length, `${own.length} projects use our own screenshots ${bad}`);
  for (const [slug, text] of [['fino-for-men', 'Shopify'], ['reset-counselling', 'Duda'], ['uk-home-detox', 'WordPress'], ['developer-portfolio', 'manikhossain.in']]) { const r = await fetch(`${base}/portfolio/${slug}`); const t = await r.text(); check(r.status === 200 && t.includes(text), `/portfolio/${slug} shows ${text}`); }
}
check(!/<div hidden id="S:/.test(front), 'every section stands in its own place in the HTML');
for (const id of ['before-after', 'website-check', 'assistant']) check(!front.includes(`id="${id}"`), `the section ${id} is gone`);
for (const id of ['your-plan', 'concepts', 'clients', 'your-style', 'missed-calls']) check(front.includes(`id="${id}"`), `home has the section ${id}`);
{ // The brand story: every step is in the HTML, with links to its services, and search engines get the same list.
  for (const id of ['day-one', 'identity', 'website', 'search', 'marketing', 'automation', 'routine', 'care', 'whole']) check(front.includes(`id="step-${id}"`), `the story has the step ${id}`);
  for (const x of ['brand-identity', 'local-seo', 'google-ads', 'ai-chatbot']) check(front.includes(`href="/services/${x}"`), `the story links to ${x}`);
  check(/"@type":"ItemList"/.test(front), 'the services are in the structured data');
}
for (const s of ['saltmarket', 'little-molar', 'northlight', 'ironclock', 'fern-and-fuse', 'dunmore-law']) for (const x of ['html', 'webp']) { const r = await fetch(`${base}/concepts/${s}.${x}`); check(r.status === 200, `${r.status} /concepts/${s}.${x}`); }

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const run = async (name, path, { w = 1366, h = 860, full = false, theme = 'dark', auth = false, wait = 1800, to = '', act } = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: full ? 'reduce' : 'no-preference', isMobile: w < 600 });
  if (auth) await ctx.addCookies(cookie.split('; ').map((c) => { const i = c.indexOf('='); return { name: c.slice(0, i), value: c.slice(i + 1), url: base }; }));
  await ctx.addInitScript((t) => { try { localStorage.setItem('theme', t); } catch {} }, theme); 
  // The test machine has no mouse, so the browser says that nobody can point at things. On the computer sizes it now says yes.
  if (w >= 1024) await ctx.addInitScript(() => { const real = window.matchMedia.bind(window); window.matchMedia = (q) => real(q.replace(/\((any-)?(hover: hover|pointer: fine)\)/g, '(min-width: 1px)')); });
  const page = await ctx.newPage(); const errs = [];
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
// The rest does not depend on each other: three at a time.
const cubes = async (p, name) => { // the live 3D shape of an inner page takes over from its picture
  await p.mouse.move(300, 300); await p.evaluate(() => window.scrollTo({ top: 30, behavior: 'instant' }));
  const on = await p.waitForFunction(() => document.documentElement.dataset.cubes === 'on', null, { timeout: 20000 }).then(() => true).catch(() => false); check(on, `${name}: the 3D cubes are on`); await p.waitForTimeout(2500);
};
const jobs = []; const later = (...job) => jobs.push(job);
later('home-journey-mid', '/', { h: 900, w: 1440, theme: 'light', to: '.jr-step:nth-child(4)' });
later('home-process-mid', '/', { h: 900, w: 1440, theme: 'light', to: '#process li:nth-child(2)' });
later('home-journey-mobile', '/', { w: 390, h: 844, theme: 'light', to: '.jr-step:nth-child(2)' });
later('home-process-mobile', '/', { w: 390, h: 844, theme: 'light', to: '#process li:nth-child(3)' });
later('post', '/blog/who-owns-your-domain-and-logins', { theme: 'light', full: true });
later('post-bn', '/blog/who-owns-your-domain-and-logins/bn', { theme: 'light', h: 1700 });
later('post-bn-mobile', '/blog/who-owns-your-domain-and-logins/bn', { w: 390, h: 844, theme: 'light' });
later('faq', '/faq', { theme: 'light', h: 1200 });
later('help', '/help', { theme: 'light', h: 1300 });
later('apps', '/apps', { theme: 'light', full: true });
later('pricing-full', '/pricing', { theme: 'light', w: 1440, full: true });
later('admin-post', '/admin/posts', { auth: true, theme: 'light', wait: 3000 });
later('home-light', '/', { theme: 'light' });
later('home-mobile', '/', { w: 390, h: 844, theme: 'light' });
later('home-mobile-full', '/', { w: 390, h: 844, theme: 'light', full: true });
later('home-full', '/', { w: 1440, h: 900, theme: 'light', full: true });
later('blog', '/blog', { theme: 'light', full: true });
later('checkout', '/checkout/business-site', { theme: 'light', h: 1200 });
later('services', '/services', { theme: 'light', full: true });
later('service', '/services/web-development', { full: true });
later('portfolio', '/portfolio', { theme: 'light', full: true });
later('project', '/portfolio/storeganise', { h: 1300 });
later('cases', '/case-studies', { h: 1500 });
later('home-cases', '/', { h: 1500, to: '#case-studies' });
later('pricing', '/pricing', { h: 1200, theme: 'light' });
later('about', '/about', { theme: 'light', full: true });
later('about-top', '/about', { theme: 'light', w: 1440, h: 900, act: (p) => cubes(p, 'about') });
later('contact-full', '/contact', { theme: 'light', w: 1440, full: true });
later('home-work', '/', { w: 1440, h: 980, theme: 'light', to: '#work', act: async (p) => { await p.locator('.ws li').nth(2).hover(); await p.waitForTimeout(1500); check(await p.locator('.ws li').nth(2).getAttribute('data-on') !== null, 'pointing at a site on the shelf opens it'); } });
later('home-work-mobile', '/', { w: 390, h: 844, theme: 'light', to: '#work' });
later('areas', '/service-areas', { theme: 'light', w: 1440, full: true });
later('area-chicago', '/service-areas/chicago', { theme: 'light', w: 1440, full: true });
later('service-ads', '/services/google-ads', { theme: 'light', w: 1440, full: true });
later('case-new', '/case-studies/up-n-go-moving-flat-rate-new-york', { theme: 'light', full: true });
later('cases-full', '/case-studies', { theme: 'light', w: 1440, full: true, act: async (p) => { await p.getByRole('tab', { name: /Shops and food/ }).click(); await p.waitForTimeout(700); check(await p.locator('.case').count() > 1, 'the case filter works'); } });
later('cases-filter', '/case-studies', { theme: 'light', w: 1440, h: 1500, act: async (p) => { await p.getByRole('tab', { name: /Shops and food/ }).click(); await p.mouse.move(5, 5); await p.waitForTimeout(500); await p.evaluate(() => window.scrollTo({ top: document.querySelector('.case').getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' })); await p.waitForTimeout(2500); } });
later('about-wall', '/about', { theme: 'light', w: 1440, h: 900, to: '.wall' });
later('home-work-open', '/', { w: 1440, h: 980, theme: 'light', to: '#work' });
later('pricing-board', '/pricing', { theme: 'light', w: 1440, h: 1150, to: '#start', act: async (p) => { await p.locator('.pb-groups button', { hasText: 'AI services' }).click(); await p.locator('.pb-services button').nth(1).click(); check(await p.locator('.pb-card').count() > 1, 'the price board shows the packages of a service'); } });
later('pricing-plan', '/pricing', { theme: 'light', w: 1440, h: 1150, to: '#plan', act: async (p) => { await p.locator('.plan label', { hasText: 'Google Ads' }).click(); check(await p.locator('.bill').getByText('Each month', { exact: true }).isVisible(), 'the plan adds up'); } });
for (const [n, label] of [['services', 'Services'], ['areas', 'Areas']]) later(`mega-${n}`, '/', { theme: 'light', w: 1440, h: 900, act: async (p) => { await p.mouse.move(500, 500); await p.waitForTimeout(1500); await p.locator('header nav').getByText(label, { exact: true }).first().hover(); await p.waitForTimeout(1800); check(await p.locator('.mega-wrap').first().isVisible(), `the ${label} menu opens`); } });
later('mega-mobile', '/', { theme: 'light', w: 390, h: 844, act: async (p) => { await p.getByRole('button', { name: /menu/i }).first().click(); await p.waitForTimeout(900); await p.getByRole('button', { name: /Services/ }).first().click().catch(() => {}); await p.waitForTimeout(700); } });
later('platforms', '/platforms', { theme: 'light', full: true });
later('contact', '/contact', { h: 1300, theme: 'light', act: async (p) => { check(await p.locator('iframe').count() === 0, 'the calendar waits for the visitor'); await p.mouse.move(400, 400); await p.waitForTimeout(6000); } });
later('pitch', '/check-plumbing');
later('admin', '/admin', { auth: true, h: 1100, theme: 'light', wait: 3500 });
later('admin-pitch', '/admin/pitch-sites', { auth: true, theme: 'light', wait: 3000 });
later('admin-projects', '/admin/projects', { auth: true, theme: 'light', wait: 3000 });
later('admin-login', '/admin/login', { theme: 'light' });
later('cubes-services', '/services', { w: 1440, h: 860, theme: 'light', act: async (p) => { await cubes(p, 'services'); await p.screenshot({ path: `${shots}/cubes-services-top.jpg`, type: 'jpeg', quality: 70 }); await p.evaluate(() => document.querySelector('.chapter:nth-of-type(3) .cube, #search .cube')?.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(3000); } });
later('cubes-cases-mobile', '/case-studies', { w: 390, h: 844, theme: 'light', act: (p) => cubes(p, 'case studies on a phone') });
for (const lang of ['en', 'bn']) later(`landing-${lang}`, `/check-app-${lang}`, { w: 1440, h: 900, theme: 'light', full: true });
later('tiles', '/portfolio', { w: 1440, h: 900, theme: 'light', to: '.work-grid', act: async (p) => { const box = await p.locator('.work-grid [data-tiles]').first().boundingBox(); await p.mouse.move(box.x + 60, box.y + 60); await p.waitForTimeout(400); await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
  // three pages at a time are drawn here without a graphics card, so it may take a while
  const on = await p.waitForSelector('.work-grid [data-tiles] canvas', { state: 'attached', timeout: 20000 }).then(() => true).catch(() => false);
  const why = on ? '' : await p.evaluate(async () => { const i = document.querySelector('.work-grid [data-tiles] img'); const s = i.currentSrc || i.src; return `${s} ${await fetch(s, { mode: 'cors' }).then((r) => r.status, (e) => e.message)}, mouse ${matchMedia('(hover: hover) and (pointer: fine)').matches}`; });
  check(on, `pointing at a project turns its picture into 3D tiles ${why}`); await p.waitForTimeout(1500); } });
later('price-open', '/pricing#seo', { w: 1440, h: 900, theme: 'light', act: async (p) => { check(await p.evaluate(() => document.getElementById('seo')?.open), '/pricing#seo opens the SEO packages'); } });
for (const [name, path] of [['services', '/services'], ['service', '/services/seo'], ['portfolio', '/portfolio'], ['project', '/portfolio/jslaw'], ['case', '/case-studies/any-temp-hvac-website-addison-chicago-suburbs'], ['cases', '/case-studies'], ['pricing', '/pricing'], ['blog', '/blog'], ['about', '/about'], ['place', '/service-areas/canada'], ['places', '/service-areas'], ['contact-page', '/contact?x=1'], ['post2', '/blog/who-owns-your-domain-and-logins']]) later(`${name}-phone`, path, { w: 390, h: 844, theme: 'light', full: true });
later('case', '/case-studies/any-temp-hvac-website-addison-chicago-suburbs', { theme: 'light', full: true });
later('place', '/service-areas/canada', { theme: 'light', full: true });
// The "Get the app" box waits until the story on the home page is read. The browser's own offer and the passing of time are played here.
later('install-box', '/', { w: 390, h: 844, theme: 'light', to: '.bst', act: async (p) => {
  await p.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => {}; e.userChoice = Promise.resolve({ outcome: 'dismissed' }); window.dispatchEvent(e); const now = Date.now; Date.now = () => now() + 40000; });
  const at = async (part) => { await p.evaluate((x) => { const r = document.querySelector('.bst').getBoundingClientRect(); window.scrollTo({ top: r.top + scrollY + r.height * x, behavior: 'instant' }); }, part); await p.waitForTimeout(2500); return p.locator('[aria-label="Install the app"]').isVisible(); };
  const seen = [await at(0.15), await at(0.5), await at(0.85)]; check(!seen.includes(true), `the app box stays away while the story is read (${seen})`);
  check(await at(0.98), 'the app box comes after the story'); } });
await Promise.all([1, 2, 3].map(async () => { while (jobs.length) await run(...jobs.shift()); }));
await browser.close();
console.log(problems.length ? `\n${problems.length} problem(s)` : '\nAll checks passed.');
process.exit(problems.length ? 1 : 0);
