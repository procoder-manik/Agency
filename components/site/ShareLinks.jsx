'use client';
import { useEffect, useState } from 'react';
import { Link2, Check, Share2, Mail } from 'lucide-react';
import SocialIcon from './SocialIcon';
import { cn } from '@/lib/utils';

/* Ways to pass a page on. rail: a quiet row of squares beside the text; otherwise larger buttons with names. */
export default function ShareLinks({ url, title, rail }) {
  const [copied, setCopied] = useState(false); const [phone, setPhone] = useState(false); const e = encodeURIComponent;
  useEffect(() => { setPhone(Boolean(navigator.share)); }, []);
  const links = [['WhatsApp', `https://wa.me/?text=${e(`${title} ${url}`)}`], ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`], ['X', `https://twitter.com/intent/tweet?url=${e(url)}&text=${e(title)}`], ['Email', `mailto:?subject=${e(title)}&body=${e(url)}`]];
  const copy = () => { navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {}); };
  return (
    <div className={cn('share', rail && 'share-rail')}>
      {links.map(([n, h]) => <a key={n} href={h} target={n === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={rail ? `Share by ${n}` : undefined}>{n === 'Email' ? <Mail size={18} aria-hidden="true" /> : n === 'X' ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1.5 1.5h3l10 13h-3zM14 1.5 9.2 7M6.8 9 2 14.5" /></svg> : <SocialIcon label={n} size={18} />}{!rail && <span>{n}</span>}</a>)}
      <button type="button" onClick={copy} aria-label={rail ? 'Copy the link' : undefined}>{copied ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}{!rail && <span>{copied ? 'Copied' : 'Copy link'}</span>}</button>
      {phone && !rail && <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})}><Share2 size={18} aria-hidden="true" /><span>More</span></button>}
    </div>
  );
}
