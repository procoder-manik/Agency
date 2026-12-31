'use client';
import { useState } from 'react';
import Link from '@/components/site/QuickLink';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PLAN, storyStep } from '@/lib/brand-story';
import LeadForm from './LeadForm';

/* "Where is your brand today?" The visitor ticks what is already there; the first gap is the step to take, with its services and prices.
   services: { slug: { name, price } }. */
export default function BrandPlan({ services = {} }) {
  const [have, setHave] = useState([]); const [form, setForm] = useState(false);
  const flip = (id) => setHave((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));
  const open = PLAN.filter((p) => !have.includes(p.id)); const now = open[0]; const step = now && storyStep(now.id); const later = open.slice(1);
  const list = (step?.services || []).filter((x) => services[x]).slice(0, 3);
  const message = `Plan made on the home page.\nAlready there: ${have.length ? PLAN.filter((p) => have.includes(p.id)).map((p) => storyStep(p.id).name).join(', ') : 'nothing yet'}\nNext step: ${now ? now.next : 'everything is ticked, wants a second look'}${later.length ? `\nAfter that: ${later.map((p) => storyStep(p.id).name).join(', ')}` : ''}`;
  return (
    <div className="grid items-stretch gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.12fr]">
      <fieldset className="border-t border-line">
        <legend className="sr-only">What your brand already has</legend>
        {PLAN.map((p) => {
          const on = have.includes(p.id); const c = storyStep(p.id).glow;
          return (
            <label key={p.id} className={cn('bp-row', now?.id === p.id && 'is-next')} style={{ '--c': c }}>
              <input type="checkbox" checked={on} onChange={() => flip(p.id)} className="sr-only" />
              <span className="bp-box" aria-hidden="true"><Check size={20} strokeWidth={3} /></span>
              <span className={cn('flex-1 text-[1.15rem] font-medium leading-snug transition-colors sm:text-[1.3rem]', on ? 'text-muted' : 'text-ink')}>{p.have}</span>
              {now?.id === p.id && <span className="bp-flag">Start here</span>}
            </label>
          );
        })}
      </fieldset>
      <div data-theme="dark" className="bp-card" style={{ '--c': step?.glow || '#00CFFF' }} aria-live="polite">
        <div className="flex gap-1.5" aria-hidden="true">{PLAN.map((p) => <i key={p.id} className="bp-dot" style={{ background: have.includes(p.id) ? storyStep(p.id).glow : now?.id === p.id ? '#fff' : 'rgb(var(--line))' }} />)}</div>
        <div key={now?.id || 'all'} className="pf-row" style={{ '--i': 0 }}>
          <h3 className="mt-7 text-[clamp(1.9rem,3.2vw,3rem)] font-medium leading-[1.03] tracking-[-0.03em]">{now ? now.next : 'You have the whole set'}</h3>
          <p className="mt-4 max-w-[34rem] text-[1.12rem] leading-relaxed">{now ? now.why : 'Good. Then the useful question is which part is weakest. We can look at all of it and tell you, free, in one call.'}</p>
          {list.length > 0 && <ul className="bst-list !max-w-none">{list.map((x) => <li key={x}><Link href={`/services/${x}`}><span>{services[x].name}</span><em>{services[x].price}</em><ArrowRight size={18} aria-hidden="true" /></Link></li>)}</ul>}
          {later.length > 0 && <p className="mt-6 text-muted">After that: <span className="text-body">{later.map((p) => storyStep(p.id).name).join(', ')}</span>.</p>}
        </div>
        <div className="mt-auto pt-8">
          {form ? <LeadForm subject="Brand plan from the home page" button="Send my plan" message={message} note="We reply with what we would do first, and what it costs." />
            : <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setForm(true)} className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">Send this plan to us</button><Link href="/contact" className="btn-ghost">Talk it through on a call</Link></div>}
        </div>
      </div>
    </div>
  );
}
