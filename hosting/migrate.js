// Creates or updates the database tables. Safe to run any number of times: finished steps are skipped.
// Run it once after uploading a new version:  node migrate.js   (or: npm run migrate)
require("./load-env");
const fs = require("fs");
const path = require("path");
const postgres = require("postgres");

(async () => {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing. Add it in the hosting panel or in the .env file.");
  const sql = postgres(process.env.DATABASE_URL, { max: 1, onnotice: () => {} });
  try {
    await sql`CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`;
    const done = new Set((await sql`SELECT name FROM _migrations`).map((r) => r.name));
    const dir = path.join(__dirname, "migrations");
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
      if (done.has(file)) continue;
      await sql.begin(async (tx) => {
        await tx.unsafe(fs.readFileSync(path.join(dir, file), "utf8"));
        await tx`INSERT INTO _migrations (name) VALUES (${file})`;
      });
      console.log("  applied", file);
    }
    console.log("Database schema is up to date.");
  } finally {
    await sql.end();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
