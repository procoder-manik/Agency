'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CONCEPTS } from '@/lib/concepts';

/* Own design studies. The list picks the one on the large screen; the page itself opens in a new tab and really works. */
export default function ConceptGallery() {
  const [k, setK] = useState(0); const now = CONCEPTS[k];
  return (
    <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.7fr_1fr]">
      <a href={`/concepts/${now.slug}.html`} target="_blank" rel="noopener" className="group block overflow-hidden rounded-2xl bg-raised" aria-label={`${now.idea} Try it: the ${now.name} concept, opens in a new tab`}>
        <span className="relative block aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {CONCEPTS.map((c, i) => <img key={c.slug} src={`/concepts/${c.slug}.webp`} alt={i === k ? `${c.name}, a concept for a ${c.kind.toLowerCase()}` : ''} width="1120" height="700" loading="lazy" decoding="async" className={cn('absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]', i === k ? 'opacity-100' : 'opacity-0')} />)}
        </span>
        <span className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-ink"><span>{now.idea}</span><span className="inline-flex items-center gap-1.5 font-semibold">Try it <ArrowUpRight size={18} /></span></span>
      </a>
      <ul className="border-t border-line">
        {CONCEPTS.map((c, i) => (
          <li key={c.slug} className="border-b border-line">
            <button type="button" aria-pressed={i === k} onClick={() => setK(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setK(i)} className={cn('flex w-full flex-wrap items-baseline justify-between gap-x-4 py-4 text-left transition-colors duration-200', i === k ? 'text-signal2' : 'text-ink')}>
              <span className="font-display text-[1.55rem] font-medium leading-tight tracking-[-0.02em]">{c.name}</span><span className="text-[0.98rem] text-body">{c.kind}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
