'use client';
import Link from '@/components/site/QuickLink';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { cn, money } from '@/lib/utils';

/* "What do you need?" in the customer's words on the left, the matching packages with real prices on the right. */
export default function PriceFinder({ needs = [] }) {
  const [sel, setSel] = useState(0);
  const now = needs[sel]; if (!now) return null;
  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <div role="tablist" aria-label="What do you need?" className="flex flex-wrap content-start gap-2">
        {needs.map((n, i) => (
          <button key={n.label} type="button" role="tab" id={`pf-${i}`} aria-selected={i === sel} aria-controls="pf-panel" onClick={() => setSel(i)}
            className={cn('rounded-lg px-4 py-3 text-left text-[1.08rem] font-medium transition-colors duration-200', i === sel ? 'bg-signal text-white' : 'bg-raised text-ink hover:bg-line')}>{n.label}</button>
        ))}
      </div>
      <div id="pf-panel" role="tabpanel" aria-labelledby={`pf-${sel}`} className="rounded-2xl border border-line">
        <ul key={sel} className="divide-y divide-line">
          {now.packages.map((p, i) => (
            <li key={p.slug} className="pf-row grid gap-x-8 gap-y-4 p-6 sm:grid-cols-[1fr_auto] sm:p-8" style={{ '--i': i }}>
              <div>
                <h3 className="text-[1.5rem] font-medium">{p.name}</h3>
                {p.tagline && <p className="mt-1.5">{p.tagline}</p>}
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.98rem]">{p.features.map((f) => <li key={f} className="flex items-center gap-1.5"><Check size={15} className="text-signal" />{f}</li>)}</ul>
              </div>
              <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end sm:justify-start">
                <p className="text-left font-display text-[2rem] sm:text-right font-medium leading-none text-ink">{p.from && <span className="block pb-1 font-sans text-[0.92rem] font-normal text-muted">from</span>}{money(p.price, p.currency)}<span className="block pt-1.5 font-sans text-[0.92rem] font-normal text-muted">{p.billing === 'monthly' ? 'a month' : p.days ? `about ${p.days} days` : 'one time'}</span></p>
                <Link href={`/checkout/${p.slug}`} className="btn-ghost btn-sm sm:mt-auto">Choose {p.name}</Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-6 py-5 sm:px-8">Something in between? <Link href="/contact" className="font-semibold text-signal hover:underline">Ask for a price</Link> or <Link href={now.href} className="font-semibold text-signal hover:underline">read about the service</Link>.</p>
      </div>
    </div>
  );
}
