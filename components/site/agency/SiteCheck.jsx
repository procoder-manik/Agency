'use client';
import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { track } from '@/lib/track';
import LeadForm from './LeadForm';

/* Type an address, get a plain-words check of that page. The findings travel with the visitor's message. */
export default function SiteCheck() {
  const [url, setUrl] = useState(''); const [s, setS] = useState({ at: 'idle' });
  async function run(e) {
    e.preventDefault(); setS({ at: 'busy' });
    try {
      const r = await fetch('/api/site-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'The check did not finish. Please try again.');
      setS({ at: 'done', ...j }); track('site_check', {});
    } catch (err) { setS({ at: 'idle', error: err.message }); }
  }
  const bad = (s.checks || []).filter((c) => !c.ok); const good = (s.checks || []).filter((c) => c.ok);
  return (
    <div>
      <form onSubmit={run} className="flex max-w-3xl flex-col gap-3 sm:flex-row">
        <input value={url} onChange={(e) => setUrl(e.target.value)} required inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-label="Your website address" placeholder="yourwebsite.com" className="field !py-4 !text-[1.15rem]" />
        <button className="btn shrink-0 bg-white px-7 py-4 text-[1.05rem] text-[#160A3E] hover:bg-[#E9E2FF]" disabled={s.at === 'busy'}>{s.at === 'busy' ? 'Looking at it…' : 'Check my site'}</button>
      </form>
      {s.error && <p role="alert" className="mt-4 text-[1.05rem] text-bad">{s.error}</p>}
      {s.at === 'done' && (
        <div className="sc-result mt-12" role="status">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-none tracking-[-0.03em] text-ink">{good.length} of {s.checks.length} in order</p>
            <p>{s.host}, home page only</p>
          </div>
          <div className="mt-5 flex gap-1.5" aria-hidden="true">{[...good, ...bad].map((c, i) => <i key={c.id} className={cn('sc-bar h-4 flex-1 rounded-[3px]', c.ok ? 'bg-[#00CFFF]' : 'bg-[#E04BFF]')} style={{ '--i': i }} />)}</div>
          <div className="mt-9 grid gap-x-14 gap-y-8 lg:grid-cols-2">
            {bad.length > 0 && <div><h3 className="text-[1.4rem] font-medium">Worth fixing</h3><ul className="mt-3">{bad.map((c) => <li key={c.id} className="flex gap-3 border-t border-line py-4"><X size={20} className="mt-0.5 shrink-0 text-signal2" /><span><b className="block font-semibold text-ink">{c.title}</b>{c.text}</span></li>)}</ul></div>}
            <div><h3 className="text-[1.4rem] font-medium">Already fine</h3><ul className="mt-3">{good.map((c) => <li key={c.id} className="flex gap-3 border-t border-line py-3"><Check size={20} className="mt-0.5 shrink-0 text-[#00CFFF]" /><span className="text-ink">{c.title}</span></li>)}</ul></div>
          </div>
          <div className="mt-9 max-w-3xl">
            <p className="mb-3 text-[1.1rem] text-ink">Want a person to look too? We reply with what we would fix first, and why.</p>
            <LeadForm subject={`Website check: ${s.host}`} button="Ask for a review" message={`Website check from the home page: ${s.host}\n${good.length} of ${s.checks.length} in order.\nTo fix: ${bad.map((c) => c.title).join('; ') || 'nothing found'}`} />
          </div>
        </div>
      )}
    </div>
  );
}
