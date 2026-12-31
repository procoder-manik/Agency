'use client';
import { useMemo, useState } from 'react';
import Link from '@/components/site/QuickLink';
import { cn } from '@/lib/utils';
import { MAP } from '@/lib/client-map';

/* Where the clients are. Pins and names point at each other. A project joins by itself once its City field is filled. */
export default function ClientMap({ pins = [], away = [] }) {
  const [on, setOn] = useState(null);
  const names = useMemo(() => [...pins, ...away].sort((a, b) => a.city.localeCompare(b.city)), [pins, away]);
  const now = pins.find((p) => p.slug === on);
  return (
    <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.65fr_1fr]">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/land.svg" alt="" width={MAP.w} height={MAP.h} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} className="relative block h-auto w-full overflow-visible" role="img" aria-label={`Map of North America with ${pins.length} client cities marked`}>
          {pins.map((p, i) => (
            <g key={p.slug} transform={`translate(${p.x} ${p.y})`} onMouseEnter={() => setOn(p.slug)} onClick={() => setOn(p.slug)} className="cursor-pointer">
              <circle r="20" fill="transparent" />
              <rect x="-7" y="-7" width="14" height="14" rx="2.5" className="cm-pin" style={{ fill: ['#00A8F0', '#4B5BFF', '#8B45FF', '#E04BFF'][i % 4], transform: p.slug === on ? 'scale(2)' : 'none' }} />
            </g>
          ))}
        </svg>
        {now && (
          <Link href={`/portfolio/${now.slug}`} className="absolute z-10 hidden w-56 overflow-hidden rounded-xl bg-[#160A3E] text-white shadow-2xl sm:block" style={{ ...(now.x > MAP.w * 0.6 ? { right: `${100 - (now.x / MAP.w) * 100 + 3}%` } : { left: `${(now.x / MAP.w) * 100 + 3}%` }), ...(now.y > MAP.h / 2 ? { bottom: `${100 - (now.y / MAP.h) * 100 - 4}%` } : { top: `${(now.y / MAP.h) * 100 - 4}%` }) }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {now.img && <img src={now.img} alt="" width="448" height="280" className="aspect-[16/10] w-full object-cover object-top" />}
            <span className="block px-4 py-3"><b className="block font-semibold leading-snug">{now.title}</b><span className="text-[0.92rem] text-white/75">{now.city}</span></span>
          </Link>
        )}
      </div>
      <div>
        <ul className="cm-list max-h-[27rem] overflow-y-auto border-y border-line pr-2" tabIndex={0} aria-label="Clients by city">
          {names.map((p) => (
            <li key={p.slug} className="border-b border-line last:border-0">
              <Link href={`/portfolio/${p.slug}`} onMouseEnter={() => setOn(p.slug)} onFocus={() => setOn(p.slug)} className={cn('flex items-baseline justify-between gap-4 py-2.5 transition-colors', p.slug === on ? 'text-signal' : 'text-ink')}><span className="font-medium">{p.city}</span><span className="text-right text-[0.95rem] text-muted">{p.title}</span></Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
