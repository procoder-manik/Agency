'use client';
import { useState } from 'react';
import Link from '@/components/site/QuickLink';

const usd = (n) => `$${Math.round(n).toLocaleString('en-US')}`;

/* The visitor's own three numbers, multiplied. No hidden factors: the sum is written out under the result. */
export default function MissedCalls() {
  const [missed, setMissed] = useState(5); const [value, setValue] = useState(350); const [win, setWin] = useState(4);
  const month = (missed * 52 / 12) * (win / 10) * value;
  const rows = [
    ['Calls and messages you miss in a week', missed, setMissed, 1, 40, 1, String(missed)],
    ['What one job is worth', value, setValue, 50, 5000, 50, usd(value)],
    ['Out of ten people you answer, how many buy?', win, setWin, 1, 10, 1, String(win)],
  ];
  return (
    <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
      <div className="space-y-9">
        {rows.map(([l, v, set, min, max, step, show], i) => (
          <div key={l}>
            <div className="flex items-baseline justify-between gap-6"><label htmlFor={`mc-${i}`} className="text-[1.1rem] text-ink">{l}</label><output htmlFor={`mc-${i}`} className="font-display text-[1.9rem] font-medium tabular-nums text-ink">{show}</output></div>
            <input id={`mc-${i}`} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mc-range mt-3" style={{ '--v': `${((v - min) / (max - min)) * 100}%` }} />
          </div>
        ))}
      </div>
      <div>
        <p className="text-[1.15rem]">Leaving every month</p>
        <p className="mt-1 font-display text-[clamp(3.4rem,9vw,7.5rem)] font-medium leading-none tracking-[-0.05em] text-ink tabular-nums" aria-live="polite">{usd(month)}</p>
        <div className="mt-7 grid grid-cols-12 items-end gap-1.5" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} className="rounded-[2px]" style={{ height: `${10 + (i + 1) * 5.5}px`, background: `color-mix(in srgb, #00CFFF ${100 - i * 9}%, #E04BFF)` }} />)}</div>
        <p className="mt-4 text-[1.15rem]">That adds up to <b className="text-ink">{usd(month * 12)}</b> in a year.</p>
        <p className="mt-3 text-muted">{missed} missed a week is about {Math.round(missed * 52 / 12)} a month. {win} in ten would buy, at {usd(value)} each.</p>
        <Link href="/services/ai-automation" className="btn-primary mt-8">Answer them automatically</Link>
      </div>
    </div>
  );
}
