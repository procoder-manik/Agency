# NextGen Agency

The agency website: services, portfolio, case studies, pricing, blog, booking, pitch websites and an admin panel.
Next.js 15 and MongoDB. Built on the same platform as the Manik Hossain portfolio, with the agency's own content and look.

## Run it

```bash
npm install
npm run setup     # creates .env.local with a secret and an admin password (printed once)
npm run dev       # http://localhost:3000 and /admin
```

Without `MONGODB_URI` the site shows the starter content, read-only. Add one to save changes, sign in to `/admin` and press **Load starter content**.

## Where things are

| What | Where |
| --- | --- |
| Agency starter content (services, packages, posts, FAQ, projects) | `lib/agency-content.js` |
| Starter settings, menus, home page texts | `lib/seed-data.js` |
| Logo and share image | `public/brand/` |
| Default colours | `app/globals.css` (top) |
| Booking calendar | Admin > Site and contact > Calendly link |
| Pitch websites | Admin > Pitch websites, shown at `/<name>` |

After the content is loaded, edit everything in `/admin`. The files above are only the start.

## Put it online

- **Vercel:** set the variables from `.env.example`, then deploy. Uploads need the Cloudinary variables there.
- **Normal Node.js hosting:** download `nextgen-site-hosting.zip` from this repository's Releases (built on every push), or run `npm run package:hosting`. Steps are in `hosting/README-HOSTING.md`.

## Copy pitch websites from the portfolio

Set `PORTFOLIO_MONGODB_URI` next to `MONGODB_URI` in `.env.local`, then run `npm run import:portfolio`. It only reads the portfolio database.
