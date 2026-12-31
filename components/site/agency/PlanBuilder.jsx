'use client';
import { useState } from 'react';
import Link from '@/components/site/QuickLink';
import { money } from '@/lib/utils';

/* Tick what you want and watch the bill. groups: [{ title, items: [{ slug, label, name, price, from, monthly }] }], prices from the packages. */
export default function PlanBuilder({ groups = [], start = [] }) {
  const all = groups.flatMap((g) => g.items); const [on, setOn] = useState(() => start.filter((s) => all.some((x) => x.slug === s)));
  const flip = (item, group) => setOn((l) => (l.includes(item.slug) ? l.filter((x) => x !== item.slug) : [...l.filter((x) => !group.one || !group.items.some((y) => y.slug === x)), item.slug]));
  const picked = all.filter((x) => on.includes(x.slug)); const once = picked.filter((x) => !x.monthly); const month = picked.filter((x) => x.monthly); const sum = (l) => l.reduce((n, x) => n + x.price, 0);
  const ask = `/contact?service=${encodeURIComponent(`My plan: ${picked.map((x) => x.name).join(', ')}`.slice(0, 280))}`;
  const line = (x) => <li key={x.slug}><span>{x.name}</span><b>{x.from ? <small>from </small> : null}{money(x.price)}</b></li>;
  return (
    <div className="plan">
      <div className="plan-pick">
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend>{g.title}</legend>
            {g.items.map((x) => (
              <label key={x.slug} data-on={on.includes(x.slug) || undefined}>
                <input type="checkbox" checked={on.includes(x.slug)} onChange={() => flip(x, g)} />
                <i aria-hidden="true" /><span>{x.label}</span><em>{money(x.price)}{x.monthly ? ' a month' : ''}</em>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="plan-side">
        <div className="bill" aria-live="polite">
          <p className="bill-name">Your plan</p>
          {!picked.length && <p className="bill-empty">Nothing ticked yet. Start with the thing that annoys you most.</p>}
          {once.length > 0 && <><p className="bill-part">To build it, once</p><ul>{once.map(line)}</ul></>}
          {month.length > 0 && <><p className="bill-part">To keep it going, each month</p><ul>{month.map(line)}</ul></>}
          {picked.length > 0 && <dl>{once.length > 0 && <div><dt>One time</dt><dd>{money(sum(once))}</dd></div>}{month.length > 0 && <div><dt>Each month</dt><dd>{money(sum(month))}</dd></div>}</dl>}
          <p className="bill-note">These are starting prices. The written quote you get before any work is the one that counts.</p>
          <Link href={picked.length ? ask : '/contact'} className="btn-primary w-full">{picked.length ? 'Send us this plan' : 'Talk to us instead'}</Link>
        </div>
      </div>
    </div>
  );
}
