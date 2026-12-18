import { NextResponse } from 'next/server';
import { adminRoute } from '@/lib/server-auth';
import { toBangla } from '@/lib/translate-post';
export const maxDuration = 60;

/* Translates one piece of an article to Bangla. The editor sends a long article piece by piece. */
export const POST = adminRoute(async (req) => {
  const { text = '', kind = 'content' } = await req.json();
  if (!String(text).trim()) throw new Error('Nothing to translate.');
  return NextResponse.json({ text: await toBangla(String(text).slice(0, 8000), { kind }) });
}, 'blog');
