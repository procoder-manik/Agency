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
      {links.map(([n, h]) => <a key={n} href={h} target={n === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={`Share by ${n}`}>{n === 'Email' ? <Mail size={18} aria-hidden="true" /> : <SocialIcon label={n === 'X' ? 'x.com' : n} size={18} />}{!rail && <span>{n}</span>}</a>)}
      <button type="button" onClick={copy} aria-label="Copy the link">{copied ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}{!rail && <span>{copied ? 'Copied' : 'Copy link'}</span>}</button>
      {phone && !rail && <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})}><Share2 size={18} aria-hidden="true" /><span>More</span></button>}
    </div>
  );
}
