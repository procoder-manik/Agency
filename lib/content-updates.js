import { createHash } from 'node:crypto';
import { Setting, Knowledge, Post, Service, Package, CaseStudy, Page, Project, Landing, Form, Popup, AreaCategory, ServiceArea } from './models';
import { SYSTEM_PAGES, withNewParts, storyOrder } from './system-pages';
import * as seed from './seed-data';
import retired from './retired-content';
import { REFRESH, GONE, ADDED } from './work-refresh';
import { SITE_SEO, PAGE_SEO } from './seo-texts';
import { MERGED_PAGES, MOVED_PACKAGES } from './agency-growth';

/* Adds the extra knowledge-base answers and applies the safe answer updates to a live database.
   Never overwrites text you edited: an answer is replaced only while it still equals the old starter text.
   Returns a short report. Used by the admin "Add starter content" button and by npm run seed. */
export async function applyContentUpdates() {
  const report = { knowledgeAdded: 0, answersUpdated: 0, faqAdded: 0, faqUpdated: 0, kept: [] };
  for (const r of [...(seed.knowledgeMore || []), ...(seed.knowledgeV5 || [])]) report.knowledgeAdded += (await Knowledge.updateOne({ question: r.question }, { $setOnInsert: r }, { upsert: true })).upsertedCount;
  for (const u of seed.answerUpdates || []) {
    if (!u.to) continue;
    const doc = await Knowledge.findOne({ question: u.question }).lean();
    if (!doc) continue;
    if (doc.answer === u.to) continue;
    if ((u.from || []).includes(doc.answer)) { await Knowledge.updateOne({ _id: doc._id }, { answer: u.to }); report.answersUpdated += 1; }
    else report.kept.push(`Answer "${u.question}" kept: you edited it.`);
  }
  const home = await Setting.findOne({ key: 'home' }).lean();
  if (home?.data) {
    const items = [...(home.data.faq?.items || [])]; let changed = false;
    for (const a of seed.homeFaqUpdates.add) if (!items.some((x) => x.q === a.q)) { items.push(a); report.faqAdded += 1; changed = true; }
    for (const r of seed.homeFaqUpdates.replace) {
      const i = items.findIndex((x) => x.q === r.q);
      if (i >= 0 && items[i].a !== r.to) { if (r.from.includes(items[i].a)) { items[i] = { ...items[i], a: r.to }; report.faqUpdated += 1; changed = true; } else report.kept.push(`Home FAQ "${r.q}" kept: you edited it.`); }
    }
    if (changed) await Setting.updateOne({ key: 'home' }, { $set: { 'data.faq.items': items } });
  }
  // Footer: a Help center link next to FAQ (once, and only if there is no link to /help yet).
  const site = await Setting.findOne({ key: 'site' }).lean();
  const cols = site?.data?.footerColumns;
  if (Array.isArray(cols) && !cols.some((c) => (c.links || []).some((l) => l.href === '/help'))) {
    const i = cols.findIndex((c) => (c.links || []).some((l) => l.href === '/faq'));
    if (i >= 0) { const next = cols.map((c, k) => (k === i ? { ...c, links: [...c.links, { label: 'Help center', href: '/help' }] } : c)); await Setting.updateOne({ key: 'site' }, { $set: { 'data.footerColumns': next } }); report.footerLink = true; }
  }
  return report;
}


const print = (s) => createHash('md5').update(String(s || '')).digest('hex').slice(0, 12);

/* Replaces the first starter texts with the agency's own writing on a live database, once.
   - the articles that came from another site go to the Trash (30 days to restore), the new articles are added
   - a service, package, case study or answer is rewritten only while its text is still the old starter text, so nothing you edited is touched. */
export async function replaceRetiredContent() {
  const report = { postsTrashed: 0, postsAdded: 0, rewritten: 0, answersTrashed: 0, kept: 0 };
  const bin = { trashedAt: new Date(), trashState: { published: true }, published: false };
  for (const p of await Post.find({ slug: { $in: [...retired.copiedPosts, ...Object.keys(retired.ownPosts)] }, trashedAt: null }).select('slug content').lean()) {
    if (!retired.copiedPosts.includes(p.slug) && print(p.content) !== retired.ownPosts[p.slug]) { report.kept += 1; continue; }
    await Post.updateOne({ _id: p._id }, bin); report.postsTrashed += 1;
  }
  for (const p of seed.posts) report.postsAdded += (await Post.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true })).upsertedCount;
  const sets = [
    [Service, seed.services, retired.services, (d) => d.content],
    [Package, seed.packages, retired.packages, (d) => [d.name, d.tagline, ...(d.features || [])].join('|')],
    [CaseStudy, seed.caseStudies, retired.caseStudies, (d) => d.overview],
  ];
  for (const [M, rows, marks, text] of sets) {
    for (const r of rows.filter((x) => marks[x.slug])) {
      const doc = await M.findOne({ slug: r.slug }).lean();
      if (!doc) continue;
      if (print(text(doc)) !== marks[r.slug]) { if (text(doc) !== text(r)) report.kept += 1; continue; }
      const { slug, order, featured, published, active, showOnHome, price, priceMax, ...words } = r; // switches, prices and order stay as saved
      await M.updateOne({ _id: doc._id }, { $set: words }); report.rewritten += 1;
    }
  }
  for (const k of await Knowledge.find({ trashedAt: null }).select('question answer').lean()) {
    if (retired.knowledge.includes(print(`${k.question}|${k.answer}`))) { await Knowledge.updateOne({ _id: k._id }, { trashedAt: new Date(), trashState: { active: true }, active: false }); report.answersTrashed += 1; }
  }
  for (const r of seed.knowledge) await Knowledge.updateOne({ question: r.question }, { $setOnInsert: r }, { upsert: true });
  const home = await Setting.findOne({ key: 'home' }).lean();
  if (home?.data) {
    const set = {};
    for (const [path, old] of Object.entries(retired.home || {})) {
      const read = (o) => path.split('.').reduce((v, k) => v?.[k], o);
      if (JSON.stringify(read(home.data)) === JSON.stringify(old)) set[`data.${path}`] = read(seed.settings.home);
    }
    if (Object.keys(set).length) { await Setting.updateOne({ key: 'home' }, { $set: set }); report.homeTexts = Object.keys(set).length; }
  }
  // New sections join page layouts that were saved before they existed.
  for (const d of SYSTEM_PAGES) {
    const page = await Page.findOne({ builtin: d.key }).select('blocks').lean();
    const blocks = page && withNewParts(d.key, page.blocks);
    if (blocks) { await Page.updateOne({ _id: page._id }, { $set: { blocks } }); report.pagesUpdated = (report.pagesUpdated || 0) + 1; }
  }
  return report;
}

/* The agency's own pictures for its first articles. A picture you chose yourself stays. */
async function addPostCovers() {
  let n = 0;
  for (const p of seed.posts) if (p.cover) n += (await Post.updateOne({ slug: p.slug, cover: { $in: [null, ''] } }, { $set: { cover: p.cover } })).modifiedCount;
  return n;
}

/* The home page slider got its own switch: every saved project is in, except the ones the starter content leaves out. */
async function addSliderSwitch() {
  const out = seed.projects.filter((p) => p.onWall === false).map((p) => p.slug);
  const left = await Project.updateMany({ slug: { $in: out } }, { $set: { onWall: false } });
  const on = await Project.updateMany({ onWall: { $exists: false } }, { $set: { onWall: true } });
  return { on: on.modifiedCount, out: left.modifiedCount };
}

/* The site's old email address, everywhere it was saved: settings, pages, answers, articles. Sign-in names and payment accounts are not touched. */
const OLD_MAIL = 'hello@manikhossain.in'; const NEW_MAIL = 'hello@nextgenagency.co';
const swapMail = (v) => (typeof v === 'string' ? v.split(OLD_MAIL).join(NEW_MAIL) : Array.isArray(v) ? v.map(swapMail) : v && Object.getPrototypeOf(v) === Object.prototype ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swapMail(x)])) : v);
async function useOwnEmail() {
  let n = 0;
  for (const M of [Setting, Page, Knowledge, Post, Service, Landing, Form, Popup]) {
    for (const d of await M.find({}).lean()) {
      if (M === Setting && d.key === 'payments') continue;
      const set = {};
      for (const [k, v] of Object.entries(d)) if (!['_id', '__v', 'createdAt', 'updatedAt'].includes(k) && JSON.stringify(v)?.includes(OLD_MAIL)) set[k] = swapMail(v);
      if (Object.keys(set).length) { await M.updateOne({ _id: d._id }, { $set: set }); n += 1; }
    }
  }
  return { changed: n };
}

/* Cities for the client map, and the sections that came with it. A city you typed yourself stays. */
async function addSectionsV9() {
  let cities = 0; let pages = 0;
  for (const p of seed.projects) if (p.location) cities += (await Project.updateOne({ slug: p.slug, location: { $in: [null, ''] } }, { $set: { location: p.location, ...(p.mapPoint ? { mapPoint: p.mapPoint } : {}) } })).modifiedCount;
  const home = await Page.findOne({ builtin: 'home' }).select('blocks').lean();
  const blocks = home && withNewParts('home', home.blocks, ['concepts', 'clientMap', 'styleStudio', 'missedCalls']);
  if (blocks) { await Page.updateOne({ _id: home._id }, { $set: { blocks } }); pages = 1; }
  return { cities, pages };
}

/* The full list of client sites, with fresh screenshots, and the three home sections that were taken out again. */
async function addWorkV10() {
  const report = { added: 0, refreshed: 0, hidden: 0, sections: 0 };
  const host = (u) => { try { return new URL(u).host.replace(/^www\./, '') + new URL(u).pathname.replace(/\/$/, ''); } catch { return ''; } };
  const saved = await Project.find({}).lean(); const slugs = new Set(saved.map((p) => p.slug)); const hosts = new Set(saved.map((p) => host(p.liveUrl)).filter(Boolean));
  for (const { slug, from, to } of REFRESH) {
    const doc = saved.find((p) => p.slug === slug); if (!doc) continue;
    const set = {}; const same = (a, b) => JSON.stringify(a || '') === JSON.stringify(b || '');
    for (const k of Object.keys(to)) if (same(doc[k], from[k]) || (k === 'scrollImage' && String(doc[k] || '').startsWith('/seed/'))) set[k] = to[k];
    if (set.mapPoint && !set.location && !same(doc.location, to.location)) delete set.mapPoint; // the pin follows the city
    if (Object.keys(set).length) { await Project.updateOne({ _id: doc._id }, { $set: set }); report.refreshed += 1; }
  }
  // An empty portfolio is left for the starter content button.
  if (saved.length) for (const p of seed.projects) if (ADDED.includes(p.slug) && !slugs.has(p.slug) && !hosts.has(host(p.liveUrl))) { await Project.create(p); report.added += 1; }
  report.hidden = (await Project.updateMany({ slug: { $in: GONE }, scrollImage: /^\/seed\// }, { $set: { published: false } })).modifiedCount;
  await CaseStudy.updateMany({ scrollImage: '/seed/shots/johnportermd.svg' }, { $set: { scrollImage: '/work-shots/johnportermd.webp' } }); await CaseStudy.updateMany({ cover: '/seed/shots/johnportermd.svg' }, { $set: { cover: '/work-shots/johnportermd.webp' } });
  await Setting.updateOne({ key: 'home', 'data.wall.count': 24 }, { $set: { 'data.wall.count': 60 } });
  report.sections = (await Page.updateMany({ builtin: 'home' }, { $pull: { blocks: { type: 'core', part: { $in: ['beforeAfter', 'siteCheck', 'assistant'] } } } })).modifiedCount;
  return report;
}

/* The brand story: the services it needs, the checklist section, and the home sections in story order. */
async function addStoryV11() {
  const report = { services: 0, sections: false };
  if (await Service.countDocuments({})) for (const s of seed.services) if (['brand-identity', 'google-business-profile', 'ai-search-visibility'].includes(s.slug)) report.services += (await Service.updateOne({ slug: s.slug }, { $setOnInsert: s }, { upsert: true })).upsertedCount;
  const home = await Page.findOne({ builtin: 'home' }).lean();
  if (home?.blocks?.length) {
    const more = withNewParts('home', home.blocks, ['brandPlan']) || home.blocks; const blocks = storyOrder(more) || more;
    if (JSON.stringify(blocks) !== JSON.stringify(home.blocks)) { await Page.updateOne({ _id: home._id }, { $set: { blocks } }); report.sections = true; }
  }
  return report;
}

/* Better titles and descriptions for search results, only where the starter wording is still in place. */
async function betterSeo() {
  const report = { pages: 0, site: false };
  for (const [slug, t] of Object.entries(PAGE_SEO)) {
    const p = await Page.findOne({ slug }).lean(); if (!p) continue; const set = {};
    if ((p.seoDescription || '') === t.was && t.seoDescription) set.seoDescription = t.seoDescription;
    if (!p.seoTitle || p.seoTitle === t.wasTitle) set.seoTitle = t.seoTitle;
    if (Object.keys(set).length) { await Page.updateOne({ _id: p._id }, { $set: set }); report.pages += 1; }
  }
  await Setting.updateOne({ key: 'home', 'data.work.intro': 'Hover a site to scroll through it. Open any project for the brief, the build and the result.' }, { $set: { 'data.work.intro': 'Real sites, live today. Open any project for the brief, the build and the result.' } });
  report.site = (await Setting.updateOne({ key: 'site', 'data.seoTitle': SITE_SEO.was }, { $set: { 'data.seoTitle': SITE_SEO.seoTitle } })).modifiedCount > 0;
  return report;
}

/* The large set of January 2027: ads, AI and local services with their prices, places, client stories and the new menus.
   New things are added. What was saved before keeps its text and price; a menu or a page changes only while it is still the first one. */
async function addServicesV13() {
  const report = { services: 0, packages: 0, stories: 0, places: 0, moved: 0, menu: false, pages: 0 };
  if (!await Service.countDocuments({})) return report; // an empty site gets everything from the starter content button
  const add = async (M, rows) => { let n = 0; for (const r of rows) n += (await M.updateOne({ slug: r.slug }, { $setOnInsert: r }, { upsert: true })).upsertedCount; return n; };
  // Pages that became services: hidden when their address now leads to the service (next.config.mjs), so nothing is shown twice.
  report.moved = (await Page.updateMany({ slug: { $in: Object.keys(MERGED_PAGES) }, published: true }, { $set: { published: false } })).modifiedCount;
  // Four packages moved to a service of their own. Their saved price stays.
  for (const slug of MOVED_PACKAGES) { const to = seed.packages.find((p) => p.slug === slug); if (to) await Package.updateOne({ slug }, { $set: { service: to.service } }); }
  report.services = await add(Service, seed.services); report.packages = await add(Package, seed.packages); report.stories = await add(CaseStudy, seed.caseStudies);
  report.places = await add(AreaCategory, seed.areaCategories) + await add(ServiceArea, seed.serviceAreas);
  const nav = await Setting.findOne({ key: 'navigation' }).lean(); const head = nav?.data?.header;
  if (Array.isArray(head)) {
    const first = seed.settings.navigation.header; let changed = false;
    const next = head.map((x) => { const to = first.find((y) => y.href === x.href && y.mega); if (!to || (x.mega?.enabled && !(x.href === '/service-areas' && !(x.mega.columns || []).length))) return x; changed = true; return { ...x, mega: to.mega }; });
    if (changed) { await Setting.updateOne({ key: 'navigation' }, { $set: { 'data.header': next } }); report.menu = true; }
  }
  for (const key of ['pricing', 'portfolio', 'caseStudies', 'contact']) {
    const page = await Page.findOne({ builtin: key }).select('blocks').lean(); const blocks = page && withNewParts(key, page.blocks);
    if (blocks) { await Page.updateOne({ _id: page._id }, { $set: { blocks } }); report.pages += 1; }
  }
  const about = await Page.findOne({ slug: 'about' }).lean(); // the first About page, untouched
  if (about?.blocks?.[0]?.heading === 'A small team that ships' && about.blocks[1]?.heading === 'Small on purpose') { await Page.updateOne({ _id: about._id }, { $set: { blocks: seed.pages.find((p) => p.slug === 'about').blocks } }); report.pages += 1; }
  await Setting.updateOne({ key: 'home', 'data.work.heading': 'Recent work' }, { $set: { 'data.work': seed.settings.home.work } });
  return report;
}

/* Brings the content of a live database up to date, each step once. Runs when the site is asked for its health after an update,
   or when an admin list loads. Starter texts you edited, and answers you deleted later, are left alone.
   A step that fails is not marked as done, so the next call tries it again. Returns '' when everything is done, or the reason it is not. */
const STEPS = [
  ['ownWordsV6', replaceRetiredContent],
  ['postCoversV7', addPostCovers],
  ['answersV5', applyContentUpdates],
  ['sliderV8', addSliderSwitch],
  ['ownEmailV9', useOwnEmail],
  ['sectionsV9', addSectionsV9],
  ['workV10', addWorkV10],
  ['storyV11', addStoryV11],
  ['seoV12', betterSeo],
  ['servicesV13', addServicesV13],
];
let done = false; let running = null;
async function runSteps() {
  let problem = '';
  for (const [name, step] of STEPS) {
    try {
      const mark = await Setting.findOne({ key: 'migrations' }).lean();
      if (mark?.data?.[name]) continue;
      const report = await step();
      await Setting.findOneAndUpdate({ key: 'migrations' }, { $set: { key: 'migrations', [`data.${name}`]: new Date().toISOString() } }, { upsert: true });
      console.log(`[content] ${name}:`, JSON.stringify(report));
    } catch (e) { problem = problem || `${name}: ${e.code || e.name}`; console.error(`[content] ${name} failed:`, e.message); }
  }
  // Also after a step that stopped halfway: whatever it did change should show.
  const { refreshContent } = await import('./revalidate'); refreshContent();
  done = !problem;
  return problem;
}
export async function ensureStarterAnswers() {
  if (done) return '';
  running = running || runSteps().finally(() => { running = null; });
  return running;
}
