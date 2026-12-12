/* Copies pitch websites (and, if you ask, case studies) from the portfolio site's database into this one.
   Reads the portfolio database only; nothing there is changed. Items that already exist here are left alone.

   In .env.local set MONGODB_URI (this site) and PORTFOLIO_MONGODB_URI (the portfolio), then:
     npm run import:portfolio                        pitch websites
     npm run import:portfolio -- --case-studies      pitch websites and case studies                       */
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();
import mongoose from 'mongoose';

const { MONGODB_URI: to, PORTFOLIO_MONGODB_URI: from } = process.env;
if (!to || !from) { console.error('Set both MONGODB_URI and PORTFOLIO_MONGODB_URI in .env.local first.'); process.exit(1); }
if (to === from) { console.error('Both addresses are the same database. Nothing was copied.'); process.exit(1); }

const a = await mongoose.createConnection(from).asPromise();
const b = await mongoose.createConnection(to).asPromise();
const sets = ['pitchsites', ...(process.argv.includes('--case-studies') ? ['casestudies'] : [])];
// Visits, likes and private prospect details belong to the portfolio, so they are not copied.
const PRIVATE = ['views', 'clicks', 'firstViewAt', 'lastViewAt', 'lastAlertAt', 'log', 'likes', 'likedDesign', 'likedKey', 'likedAt', 'designViews', 'contactName', 'contactEmail', 'contactPhone', 'note'];
for (const name of sets) {
  const rows = await a.collection(name).find({ trashedAt: null }).toArray();
  let added = 0;
  for (const row of rows) {
    const doc = Object.fromEntries(Object.entries(row).filter(([k]) => k !== '_id' && !(name === 'pitchsites' && PRIVATE.includes(k))));
    added += (await b.collection(name).updateOne({ slug: doc.slug }, { $setOnInsert: doc }, { upsert: true })).upsertedCount;
  }
  console.log(`${name}: ${added} copied, ${rows.length - added} already here`);
}
await a.close(); await b.close();
