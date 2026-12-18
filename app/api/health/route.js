import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { User } from '@/lib/models';
import { getAdmin } from '@/lib/server-auth';
import { ensureStarterAnswers } from '@/lib/content-updates';

export const dynamic = 'force-dynamic';

/* Open /api/health to check setup. Visitors see only whether the site is healthy. Signed-in admins, or anyone while
   the first admin has not been created yet, also see which values exist (never the values themselves). */
export async function GET() {
  const set = (k) => Boolean(process.env[k] && String(process.env[k]).trim());
  const env = Object.fromEntries(['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'NEXT_PUBLIC_SITE_URL', 'CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET', 'RESEND_API_KEY', 'SMTP_HOST', 'GEMINI_API_KEY', 'GROQ_API_KEY', 'OPENROUTER_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'CRON_SECRET'].map((k) => [k, set(k)]));
  let database = 'not configured'; let adminUsers = null; let content = 'starter';
  if (env.MONGODB_URI) {
    try { await dbConnect(); adminUsers = await User.countDocuments(); database = 'connected'; }
    catch (e) { database = 'error'; console.error('[health]', String(e.message).replace(/\/\/[^@]*@/, '//***@').slice(0, 200)); }
  }
  // After an update this also brings the saved content up to date. An empty database (no admin yet) is left alone.
  if (database === 'connected' && adminUsers > 0) content = (await ensureStarterAnswers()) || 'up to date';
  const full = !env.MONGODB_URI || adminUsers === 0 || Boolean(await getAdmin().catch(() => null));
  return NextResponse.json({ ok: database === 'connected', database, content, ...(full ? { adminUsers, env } : {}) }, { headers: { 'Cache-Control': 'no-store' } });
}
