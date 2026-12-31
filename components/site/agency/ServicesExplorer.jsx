'use client';
import Link from '@/components/site/QuickLink';
import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ServiceArt, artKind } from '../ServiceArt';

const TINT = { Brand: 'linear-gradient(135deg, #0A6BFF, #8B45FF)', Websites: 'linear-gradient(135deg, #0B62D6, #3B46F0)', Growth: 'linear-gradient(135deg, #3B46F0, #7527EE)', Automation: 'linear-gradient(135deg, #7527EE, #B91FCB)' };

/* Every service in one place: pick a name, see what it is, what you get and what it costs.
   Wide screens: names on the left, the chosen one on the right. Phones: each name opens in place. All of it is in the HTML. */
export default function ServicesExplorer({ services = [] }) {
  const [sel, setSel] = useState(services[0]?.slug);
  return (
    <ul className="relative border-t border-line lg:min-h-[41rem]">
      {services.map((s) => {
        const on = sel === s.slug;
        return (
          <li key={s.slug} className="border-b border-line lg:w-[46%]">
            <button type="button" aria-expanded={on} aria-controls={`svc-${s.slug}`} onClick={() => setSel(s.slug)} onMouseEnter={() => window.matchMedia('(min-width: 1024px) and (hover: hover)').matches && setSel(s.slug)}
              className={cn('flex w-full items-center justify-between gap-4 py-4 text-left font-display text-[1.6rem] font-medium leading-tight tracking-[-0.02em] transition-colors duration-200 sm:text-[2rem]', on ? 'text-signal' : 'text-ink')}>
              {s.name}
              <ChevronDown size={22} className={cn('shrink-0 text-muted transition-transform duration-300 lg:-rotate-90', on && 'rotate-180 text-signal lg:-rotate-90')} />
            </button>
            <div id={`svc-${s.slug}`} hidden={!on} className="pb-6 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[49%] lg:pb-0">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl text-white" style={{ background: TINT[s.group] || TINT.Websites }}>
                <div className={cn('grid place-items-center px-8 pt-10', on && 'va-on')}><ServiceArt kind={artKind(s.name, s.slug)} className="h-40 w-auto sm:h-52" /></div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <p className="text-[1.15rem] leading-relaxed">{s.summary}</p>
                  <ul className="mt-5 space-y-2">
                    {(s.homePoints || []).slice(0, 3).map((p) => <li key={p} className="flex gap-2.5 text-white/90"><Check size={18} className="mt-1 shrink-0" />{p}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <span className="font-display text-xl font-medium">{s.price}</span>
                    <Link href={`/services/${s.slug}`} className="btn bg-white text-[#160A3E] hover:bg-white/90">About {s.name}</Link>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
