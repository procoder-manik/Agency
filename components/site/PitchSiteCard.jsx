'use client';
import { useRef, useState } from 'react';
import PxFrame, { Go } from './agency/PxFrame';

/* A website made for a client (Admin > Pitch websites, "Show as a card"). Opens the live one-page site in a new tab.
   The card shows its picture (Card picture, or the screenshot saved for it). Without one it shows a light poster in the
   website's colours, and the live website loads only while someone hovers the card on a computer, so a page of cards
   never loads a dozen whole websites at once. */
export default function PitchSiteCard({ site: s, look = 'plain' }) {
  const accent = /^#[0-9a-f]{6}$/i.test(s.accent || '') ? s.accent : '#2563EB'; const name = s.client || s.name;
  const [live, setLive] = useState(false); const timer = useRef(null);
  const enter = () => { if (s.cover || live || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return; timer.current = setTimeout(() => setLive(true), 350); };
  const leave = () => clearTimeout(timer.current);
  return (
    <a href={`/${s.slug}`} target="_blank" rel="noopener" onMouseEnter={enter} onMouseLeave={leave} className={`pic-card group ${look === 'card' ? 'on-panel' : ''}`}>
      <PxFrame src={s.cover} alt={`${name} website`} aspect="aspect-[3/2]">
        {s.cover ? null : (
          <div className="relative h-full w-full" style={{ background: `radial-gradient(120% 90% at 85% 0%, ${accent}cc, transparent 60%), #160A3E` }}>
            {/* Poster: a sketch of a website in its own colours */}
            <div aria-hidden className="absolute inset-0 p-6 text-white">
              <span className="block h-2.5 w-16 rounded-[2px] bg-white/70" />
              <p className="mt-9 max-w-[80%] font-display text-2xl font-medium leading-tight">{name}</p>
              <span className="mt-3 block h-2 w-3/5 rounded-[2px] bg-white/30" /><span className="mt-2 block h-2 w-2/5 rounded-[2px] bg-white/20" />
              <span className="mt-5 inline-block h-7 w-28 rounded-[4px]" style={{ background: accent }} />
            </div>
            {live && <iframe src={`/${s.slug}?card=1`} title={`${name} website preview`} tabIndex={-1} aria-hidden="true" scrolling="no" className="pp-fade pointer-events-none absolute left-0 top-0 h-[400%] w-[400%] origin-top-left scale-[.25] border-0" />}
          </div>
        )}
      </PxFrame>
      <div className="pic-cap">
        <div className="min-w-0">
          <h3 className="pic-name">{name}</h3>
          <p className="pic-meta">{[s.category || 'Website', s.location].filter(Boolean).join(', ')}</p>
          {s.summary && <p className="pic-text">{s.summary}</p>}
        </div>
        <Go />
      </div>
    </a>
  );
}
