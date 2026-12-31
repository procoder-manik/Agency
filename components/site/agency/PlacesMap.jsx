'use client';
import { useState } from 'react';
import Link from '@/components/site/QuickLink';
import { MAP } from '@/lib/client-map';

const C = ['#00CFFF', '#6E8BFF', '#A66BFF', '#E04BFF'];
/* The places we work in, on the map; the ones across the water stand beside it. Point at one to read about it.
   pins: [{ slug, name, x, y, line, clients }], away: the same without x and y. */
export default function PlacesMap({ pins = [], away = [] }) {
  const all = [...pins, ...away]; const [on, setOn] = useState(pins[0]?.slug); const now = all.find((p) => p.slug === on) || all[0];
  if (!now) return null;
  return (
    <div className="pm">
      <div className="pm-map">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/land.svg" alt="" width={MAP.w} height={MAP.h} decoding="async" />
        {pins.map((p, i) => (
          <Link key={p.slug} href={`/service-areas/${p.slug}`} className="pm-pin" data-on={p.slug === on || undefined} aria-label={`${p.name}: websites and SEO`} style={{ left: `${(p.x / MAP.w) * 100}%`, top: `${(p.y / MAP.h) * 100}%`, '--c': C[i % 4], '--s': `${Math.min(30, 13 + p.clients * 2.2)}px` }} onPointerEnter={() => setOn(p.slug)} onFocus={() => setOn(p.slug)}><i /><span>{p.name}</span></Link>
        ))}
      </div>
      <div className="pm-side">
        <div className="pm-now" aria-live="polite">
          <p className="pm-name">{now.name}</p><p>{now.line}</p>
          <p className="pm-count">{now.clients > 0 ? `${now.clients} client ${now.clients === 1 ? 'site' : 'sites'} in and around it` : 'Working online from the first call'}</p>
          <Link href={`/service-areas/${now.slug}`} className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">Open this place</Link>
        </div>
        {away.length > 0 && <div className="pm-away"><p>Across the water</p><ul>{away.map((p) => <li key={p.slug}><Link href={`/service-areas/${p.slug}`} data-on={p.slug === on || undefined} onPointerEnter={() => setOn(p.slug)} onFocus={() => setOn(p.slug)}>{p.name}</Link></li>)}</ul></div>}
      </div>
    </div>
  );
}
