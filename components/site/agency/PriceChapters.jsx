import Link from '@/components/site/QuickLink';
import { Check } from 'lucide-react';
import { money, BILLING } from '@/lib/utils';
import { chaptersOf } from '@/lib/brand-story';
import { fromPrice } from '@/lib/from-price';
import { hasChoice, yearlyTotal, yearlySavings } from '@/lib/plans';
import OpenHash from './OpenHash';

function PriceRow({ p }) {
  const quote = p.checkoutMode === 'quote'; const choice = hasChoice(p); const save = yearlySavings(p);
  const per = choice ? 'per month' : BILLING[p.billing] || p.billing;
  return (
    <li className="price-row">
      <div>
        <h4>{p.name}</h4>
        {p.tagline && <p className="mt-1.5">{p.tagline}</p>}
        <ul className="price-has">{(p.features || []).map((f) => <li key={f}><Check size={16} className="mt-1 shrink-0 text-signal" aria-hidden="true" />{f}</li>)}</ul>
      </div>
      <div className="price-side">
        <p><strong>{p.priceMax && !choice ? <small>from</small> : null}{money(p.price, p.currency)}</strong><span>{per}{p.deliveryDays ? `, about ${p.deliveryDays} days` : ''}</span>{choice && save.amount > 0 && <span>or {money(yearlyTotal(p), p.currency)} a year, {save.percent}% less</span>}</p>
        <Link href={quote ? `/contact?service=${encodeURIComponent(p.name)}` : `/checkout/${p.slug}`} className="btn-ghost btn-sm">{quote ? 'Ask for a quote' : `Choose ${p.name}`}</Link>
      </div>
    </li>
  );
}

/* Every price in the order of the brand story. A service shows its lowest price at once and opens to its packages, so the page
   stays short on a phone. /pricing#<service> opens that service. */
export default function PriceChapters({ services }) {
  return (
    <>
      {chaptersOf(services).map((c, n) => (
        <section key={c.id} className="story-row">
          <div className="story-side"><h3 className="h-part">{c.name}</h3><p className="mt-3 text-[1.1rem] leading-relaxed text-muted">{c.title}</p></div>
          <div className="price-list">
            {c.items.map((s, i) => {
              const low = s.from || [...s.packages].sort((a, b) => a.price - b.price)[0];
              return (
                <details key={s.slug} id={s.slug} open={!n && !i}>
                  <summary><span>{s.name}</span><em>{fromPrice(low)}</em><i aria-hidden="true" /></summary>
                  <div className="pb-8">
                    <p className="max-w-2xl text-[1.08rem] leading-relaxed">{s.summary}{s.page !== false && <> <Link href={`/services/${s.slug}`} className="font-medium text-signal hover:underline">What {s.name} includes</Link></>}</p>
                    <ul className="mt-5">{s.packages.map((p) => <PriceRow key={p.slug} p={p} />)}</ul>
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      ))}
      <OpenHash />
    </>
  );
}
