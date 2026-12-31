'use client';
import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site/QuickLink';
import { cn, money } from '@/lib/utils';
import { hasChoice, yearlyTotal, yearlySavings } from '@/lib/plans';
import { Arrow } from './Arrow';

const COLS = 18; const ROWS = 5; const N = COLS * ROWS;
const shade = (t) => { const s = [[0, 207, 255], [75, 91, 255], [139, 69, 255], [224, 75, 255]]; const x = Math.min(0.999, t) * 3; const i = Math.floor(x); return `rgb(${s[i].map((v, k) => Math.round(v + (s[i + 1][k] - v) * (x - i))).join(' ')})`; };
/* How big a package is, in squares: the same squares the logo is made of. Every level adds to the one before. */
function Blocks({ level }) {
  const n = Math.round(N * Math.min(1, Math.max(0.07, level)));
  return (
    <svg viewBox={`0 0 ${COLS * 10} ${ROWS * 10}`} className="pb-blocks" aria-hidden="true">
      {Array.from({ length: N }, (_, i) => { const c = Math.floor(i / ROWS); const r = ROWS - 1 - (i % ROWS); const on = i < n; return <rect key={i} x={c * 10 + 1} y={r * 10 + 1} width="8" height="8" rx="1.6" style={{ fill: on ? shade(c / COLS) : undefined, '--d': `${c * 16}ms` }} data-on={on || undefined} />; })}
    </svg>
  );
}

const per = (p) => (p.billing === 'monthly' ? 'a month' : p.billing === 'yearly' ? 'a year' : 'one time');

function Card({ p, level, yearly, before }) {
  const quote = p.checkoutMode === 'quote'; const choice = hasChoice(p); const y = choice && yearly; const save = yearlySavings(p);
  const href = quote ? `/contact?service=${encodeURIComponent(p.name)}` : `/checkout/${p.slug}${choice ? `?period=${y ? 'yearly' : 'monthly'}` : ''}`;
  return (
    <li className={cn('pb-card', p.popular && 'is-top')} data-theme={p.popular ? 'dark' : undefined}>
      {p.popular && <span className="pb-flag">Most people pick this</span>}
      <h3>{p.name}</h3>
      <p className="pb-tag">{p.tagline}</p>
      <p className="pb-price">{p.priceMax && !choice ? <small>from</small> : null}<strong>{money(y ? yearlyTotal(p) : p.price, p.currency)}</strong><span>{y ? 'a year' : per(p)}</span></p>
      <p className="pb-time">{y && save.amount > 0 ? `You save ${money(save.amount, p.currency)}` : p.days ? `Ready in about ${p.days} days` : p.billing === 'monthly' ? 'Stop any month' : 'Date agreed with you'}</p>
      <Blocks level={level} />
      <Link href={href} className={p.popular ? 'btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]' : 'btn-primary'}>{quote ? 'Ask for a quote' : 'Choose this'}<span className="sr-only">: {p.name}</span></Link>
      <ul>{p.features.map((f) => <li key={f} className={/^Everything in/.test(f) ? 'is-plus' : undefined}>{f}</li>)}</ul>
      {before && !p.features.some((f) => /^Everything in/.test(f)) && <p className="sr-only">One level above {before}</p>}
    </li>
  );
}

/* The price board: a group, a service in it, and its packages side by side. groups: [{ id, name, services: [{ slug, name, line, packages }] }]. */
export default function PriceBoard({ groups = [] }) {
  const [g, setG] = useState(() => Math.max(0, groups.findIndex((x) => x.id === 'website'))); const [s, setS] = useState(0); const [yearly, setYearly] = useState(false); const box = useRef(null);
  // /pricing?service=google-ads opens the board there.
  useEffect(() => { const want = new URLSearchParams(window.location.search).get('service'); if (!want) return; groups.forEach((x, i) => { const j = x.services.findIndex((y) => y.slug === want); if (j >= 0) { setG(i); setS(j); box.current?.scrollIntoView(); } }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const group = groups[g]; const svc = group?.services[s]; if (!svc) return null;
  const list = svc.packages; const most = Math.max(...list.map((p) => p.price)); const switchable = list.some(hasChoice);
  return (
    <div ref={box} className="pb scroll-mt-28">
      <div className="pb-groups" role="group" aria-label="Kind of work">
        {groups.map((x, i) => <button key={x.id} type="button" aria-pressed={i === g} onClick={() => { setG(i); setS(0); }}>{x.name}</button>)}
      </div>
      <div className="pb-stage">
        <div className="pb-services" role="group" aria-label={`Services in ${group.name}`}>
          {group.services.map((x, i) => <button key={x.slug} type="button" aria-pressed={i === s} onClick={() => setS(i)}><span>{x.name}</span><em>{money(Math.min(...x.packages.map((p) => p.price)))}</em></button>)}
        </div>
        <div className="pb-main" aria-live="polite">
          <div className="pb-top">
            <p>{svc.line} <Link href={`/services/${svc.slug}`} className="whitespace-nowrap font-semibold text-signal hover:underline">About this service</Link></p>
            {switchable && <div className="pb-switch" role="group" aria-label="Billing">{[['Monthly', false], ['Yearly', true]].map(([l, v]) => <button key={l} type="button" aria-pressed={yearly === v} onClick={() => setYearly(v)}>{l}</button>)}</div>}
          </div>
          <ul key={svc.slug} className="pb-cards" style={{ '--n': Math.min(list.length, 4) }}>
            {list.map((p, i) => <Card key={p.slug} p={p} yearly={yearly} level={list.length === 1 ? 1 : 0.25 + 0.75 * Math.sqrt(p.price / most) * ((i + 1) / list.length) ** 0.4} before={list[i - 1]?.name} />)}
          </ul>
          <p className="pb-more"><Link href="/contact">Something in between? Tell us and we write you a price <Arrow /></Link></p>
        </div>
      </div>
    </div>
  );
}
