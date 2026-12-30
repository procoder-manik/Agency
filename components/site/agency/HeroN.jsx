'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { sized } from '@/lib/img';

const BAND = 'M66 173 A57 57 0 0 1 150 96 L408 381 A58 58 0 0 1 323 460Z';

/* The agency mark at full size. Its folded band is a window: real client sites scroll slowly inside it, one after another.
   Pauses while the pointer is on it; with reduced motion the first site stays still. */
export default function HeroN({ projects = [] }) {
  const list = projects.filter((p) => /^(https?:|\/work-shots\/)/.test(p.scrollImage || '')).slice(0, 5);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false); // later sites load after the first one, so the page opens quickly
  useEffect(() => { const t = setTimeout(() => setReady(true), 2500); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (list.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % list.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused, list.length]);
  const now = list[i];
  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <svg viewBox="44 30 424 462" className="hero-n block h-auto w-full overflow-visible" role="img" aria-label={now ? `The agency logo with the ${now.title} website inside it` : 'The agency logo'}>
        <defs>
          <linearGradient id="n-left" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stopColor="#00CFFF" /><stop offset="1" stopColor="#0A6BFF" /></linearGradient>
          <linearGradient id="n-band" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00CFFF" /><stop offset=".5" stopColor="#4B5BFF" /><stop offset="1" stopColor="#C13BFF" /></linearGradient>
          <linearGradient id="n-right" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7A3DFF" /><stop offset="1" stopColor="#E04BFF" /></linearGradient>
          <clipPath id="n-clip"><path d={BAND} /></clipPath>
        </defs>
        <path className="n-part" d="M50 150 L148 258 V428 A49 49 0 0 1 50 428Z" fill="url(#n-left)" />
        <path className="n-part n-2" d="M303 140H388V185H422V384L303 252Z" fill="url(#n-right)" />
        <g className="n-part n-1" clipPath="url(#n-clip)">
          <path d={BAND} fill="url(#n-band)" />
          {list.map((p, k) => (k === 0 || ready) && (
            <g key={p.slug} style={{ opacity: k === i ? 1 : 0, transition: 'opacity .9s ease' }}>
              <image className={k === i ? 'n-site' : undefined} href={sized(p.scrollImage, 900)} x="44" y="76" width="392" style={{ animationPlayState: paused ? 'paused' : 'running' }} />
            </g>
          ))}
        </g>
        <g className="n-pixels">
          <rect x="303" y="85" width="27" height="27" rx="2" fill="#5B55FF" /><rect x="356" y="36" width="21" height="21" rx="2" fill="#6E50FF" />
          <rect x="356" y="81" width="36" height="36" rx="3" fill="#8B45FF" /><rect x="408" y="47" width="38" height="39" rx="3" fill="#C850FF" /><rect x="414" y="114" width="46" height="46" rx="3" fill="#B045FF" />
        </g>
      </svg>
      {now && (
        <p className="mt-5 text-right text-[0.95rem] text-muted">
          <span className="rounded-md bg-base/80 box-decoration-clone px-2 py-1">Inside the N: <Link href={`/portfolio/${now.slug}`} className="font-medium text-ink underline decoration-line underline-offset-4 transition hover:decoration-ink">{now.title}</Link>, {String(now.industry || '').toLowerCase()}</span>
        </p>
      )}
    </div>
  );
}
