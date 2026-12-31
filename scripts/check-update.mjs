/* Checks the content update on a database that was saved before it (used by the GitHub workflow, on a database of its own).
   prepare: writes the old state. check: asks a running site for its health, which applies the update, and looks at the result. */
import mongoose from 'mongoose';
import { projects } from '../lib/agency-content.js';
import { REFRESH, ADDED } from '../lib/work-refresh.js';

const db = (await mongoose.connect(process.env.MONGODB_URI)).connection.db; let bad = 0;
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} update: ${what}`); if (!ok) bad += 1; };
const mine = 'https://example.com/my-own-picture.png';
if (process.argv[2] === 'prepare') {
  const old = projects.filter((p) => !ADDED.includes(p.slug)).map((p) => ({ ...p, ...(REFRESH.find((r) => r.slug === p.slug)?.from || {}), trashedAt: null }));
  old.find((p) => p.slug === 'kyoto-palace').scrollImage = mine;
  old.push({ slug: 'montrealseoagency', title: 'Montreal SEO Agency', scrollImage: '/seed/shots/montrealseoagency.svg', published: true, trashedAt: null, liveUrl: 'https://montrealseoagency.ca/' });
  old.push({ slug: 'my-nima', title: 'My Nima', scrollImage: mine, published: true, trashedAt: null, liveUrl: 'https://www.nimanow.com' });
  await db.collection('projects').insertMany(old);
  await db.collection('settings').insertMany([{ key: 'migrations', data: Object.fromEntries(['ownWordsV6', 'postCoversV7', 'answersV5', 'sliderV8', 'ownEmailV9', 'sectionsV9'].map((k) => [k, 'done'])) }, { key: 'home', data: { wall: { count: 24 } } }]);
  await db.collection('users').insertOne({ email: 'old@example.com', name: 'Old', role: 'admin' }); // without an admin the site counts as not set up yet
  await db.collection('pages').insertOne({ builtin: 'home', slug: '__home', title: 'Home', trashedAt: null, blocks: ['hero', 'wall', 'beforeAfter', 'services', 'siteCheck', 'assistant', 'cta'].map((part) => ({ type: 'core', part })) });
} else {
  let health = {}; for (let i = 0; i < 40; i++) { try { health = await (await fetch(`${process.env.CHECK_URL}/api/health`)).json(); if (health.database) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }
  const mark = await db.collection('settings').findOne({ key: 'migrations' }); check(mark?.data?.workV10 && mark.data.storyV11 && mark.data.seoV12 && mark.data.servicesV13, `applied (${JSON.stringify(health).slice(0, 200)})`);
  const rows = Object.fromEntries((await db.collection('projects').find().toArray()).map((p) => [p.slug, p]));
  check(ADDED.filter((s) => s !== 'nima').every((s) => rows[s]?.published && rows[s].scrollImage.startsWith('/work-shots/')), 'new client sites added');
  check(!rows.nima, 'a site that was already saved under another name is not added twice');
  check(rows['kyoto-palace'].scrollImage === mine && rows['kyoto-palace'].cms === 'Square Online', 'a picture the owner chose stays, the platform is corrected');
  const wrong = REFRESH.filter((r) => r.slug !== 'kyoto-palace' && Object.keys(r.to).some((k) => JSON.stringify(rows[r.slug][k]) !== JSON.stringify(r.to[k]))); check(!wrong.length, `old projects corrected ${wrong.map((r) => r.slug)}`);
  check(rows.montrealseoagency.published === false, 'a site that is gone is hidden');
  const parts = (await db.collection('pages').findOne({ builtin: 'home' })).blocks.map((b) => b.part).join(); check(parts === 'hero,brandPlan,wall,services,cta', `removed sections left the saved home page (${parts})`);
  check((await db.collection('settings').findOne({ key: 'home' })).data.wall.count === 60, 'the slider shows more sites');
}
await mongoose.disconnect(); process.exit(bad ? 1 : 0);
