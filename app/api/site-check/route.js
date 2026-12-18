import { NextResponse } from 'next/server';
import { rateLimit, clientIp } from '@/lib/ratelimit';
import { fetchHtml } from '@/lib/safe-fetch';
import { checkPage } from '@/lib/site-check';

const fail = (error, status = 400) => NextResponse.json({ error }, { status });
const NOT_ADDRESS = 'That does not look like a website address. Try something like yourwebsite.com.';

/* Public: checks one home page for a visitor. Only public addresses on the usual ports are opened, and only the findings go back, never the page. */
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const raw = String(b.url || '').trim().slice(0, 200); const typed = /^https?:\/\//i.test(raw);
  let u; try { u = new URL(typed ? raw : `https://${raw}`); } catch { return fail(NOT_ADDRESS); }
  if (!u.hostname.includes('.') || u.port || u.username) return fail(NOT_ADDRESS);
  if (!(await rateLimit(`site-check:${await clientIp()}`, 8, 600))) return fail('That is a lot of checks in a short time. Try again in a few minutes.', 429);
  for (const address of typed ? [u.origin] : [u.origin, `http://${u.host}`]) {
    try {
      const page = await fetchHtml(`${address}/`, { timeout: 8000, webPorts: true });
      if (!/<(html|body|head)\b/i.test(page.html)) return fail('That address did not send back a web page.', 422);
      return NextResponse.json({ host: new URL(page.url).host.replace(/^www\./, ''), checks: checkPage(page) });
    } catch (e) {
      if (/error (401|403|429|503)/.test(e.message)) return fail('That website does not let automatic visitors in, so we could not check it. Send us a message and we will look at it ourselves.', 422);
    }
  }
  return fail('We could not open that website. Check the spelling, or try again in a minute.', 422);
}
