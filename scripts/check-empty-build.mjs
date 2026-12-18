/* Repeats what happens on Hostinger: the site is built while the database is connected but empty, then started and filled.
   Every detail page must open, and starter texts saved by an older version must be swapped without touching edited ones. */
import mongoose from 'mongoose';

const base = 'http://127.0.0.1:3000'; let bad = 0;
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) bad += 1; };
for (let i = 0; i < 40; i++) { try { if ((await fetch(`${base}/api/health`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }

await mongoose.connect(process.env.MONGODB_URI); const db = mongoose.connection.db;
const core = (parts) => parts.map((part) => ({ type: 'core', part }));
await db.collection('posts').insertMany([
  { slug: 'woocommerce-or-shopify', title: 'Old copied article', content: 'Old', category: 'guides', kind: 'article', published: true, publishedAt: new Date(), trashedAt: null },
  { slug: 'wordpress-speed-checklist', title: 'Edited by the owner', content: 'My own words', category: 'guides', kind: 'article', published: true, publishedAt: new Date(), trashedAt: null },
]);
await db.collection('settings').insertOne({ key: 'home', data: { pricing: { heading: 'Simple packages', intro: 'My own intro' } } });
await db.collection('settings').insertOne({ key: 'site', data: { email: 'hello@manikhossain.in', phone: '123' } });
await db.collection('pages').insertOne({ title: 'Old mail', slug: 'old-mail', published: true, trashedAt: null, content: 'Write to hello@manikhossain.in today', blocks: [{ type: 'text', text: 'Mail hello@manikhossain.in' }] });
await db.collection('pages').insertOne({ title: 'Home', slug: 'home', builtin: 'home', published: true, trashedAt: null, blocks: core(['hero', 'services', 'work', 'process', 'cta']) });

const login = await fetch(`${base}/api/admin/auth`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }) });
const cookie = (login.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; '); check(login.ok, 'admin sign-in');
const api = async (p, method = 'GET') => (await fetch(base + p, { method, headers: { cookie } })).json();
await api('/api/admin/seed', 'POST');
await db.collection('posts').updateOne({ slug: 'contact-form-people-finish' }, { $set: { cover: '' } });
const health = await api('/api/health'); check(health.content === 'up to date', `content brought up to date without opening the admin (${health.content})`);
const pic = await db.collection('posts').findOne({ slug: 'contact-form-people-finish' }); check(pic.cover === '/blog/contact-form-people-finish.png', 'the article got its own picture');

const copied = await db.collection('posts').findOne({ slug: 'woocommerce-or-shopify' }); check(copied.trashedAt && copied.published === false, 'the copied article is in the Trash');
const edited = await db.collection('posts').findOne({ slug: 'wordpress-speed-checklist' }); check(!edited.trashedAt && edited.content === 'My own words', 'an edited article is untouched');
const home = await db.collection('settings').findOne({ key: 'home' }); check(home.data.pricing.heading !== 'Simple packages' && home.data.pricing.intro === 'My own intro', `home texts: unedited swapped, edited kept (${home.data.pricing.heading})`);
const page = await db.collection('pages').findOne({ builtin: 'home' }); check(page.blocks.map((b) => b.part).join() === 'hero,wall,beforeAfter,siteCheck,services,journey,assistant,work,concepts,clientMap,process,styleStudio,missedCalls,platforms,cta', `new home sections joined the saved layout (${page.blocks.map((b) => b.part)})`);

const site = await db.collection('settings').findOne({ key: 'site' }); const old = await db.collection('pages').findOne({ slug: 'old-mail' });
check(site.data.email === 'hello@nextgenagency.co' && site.data.phone === '123' && !JSON.stringify(old).includes('hello@manikhossain.in') && JSON.stringify(old).split('hello@nextgenagency.co').length === 3, 'the saved email address is the new one');
const slugs = async (c, q = {}) => (await db.collection(c).find({ trashedAt: null, ...q }).project({ slug: 1, bn: 1, title: 1 }).toArray());
const paths = ['/', '/blog', '/portfolio', '/services', '/pricing', '/case-studies', '/apps', '/faq', '/help', '/contact', '/service-areas'];
for (const p of await slugs('posts')) { paths.push(`/blog/${p.slug}`); if (p.bn?.content) paths.push(`/blog/${p.slug}/bn`); }
for (const x of await slugs('casestudies')) paths.push(`/case-studies/${x.slug}`);
for (const x of (await slugs('services')).slice(0, 40)) paths.push(`/services/${x.slug}`);
for (const x of (await slugs('projects')).slice(0, 12)) paths.push(`/portfolio/${x.slug}`);
for (const x of await slugs('serviceareas')) paths.push(`/service-areas/${x.slug}`);
const wrong = [];
for (const p of paths) for (let i = 0; i < 2; i += 1) { const r = await fetch(base + p); if (r.status !== 200) wrong.push(`${r.status} ${p}`); }
const front = await (await fetch(`${base}/blog`)).text(); check(front.includes('/blog/contact-form-people-finish.png') && !front.includes('woocommerce-or-shopify'), 'the blog list shows the new articles with pictures');
check((await (await fetch(base)).text()).includes('wall-plane'), 'the home page shows the new sections');
check(!wrong.length, `${paths.length} pages open after an empty-database build ${wrong.join(', ')}`);
check(paths.filter((p) => p.endsWith('/bn')).length >= 6, 'articles have Bangla pages');
for (const p of ['/blog/not-there', '/blog/wordpress-speed-checklist/bn', '/blog/woocommerce-or-shopify']) { const r = await fetch(base + p); check(r.status === 404, `${r.status} ${p}`); }
await mongoose.disconnect();
process.exit(bad ? 1 : 0);
