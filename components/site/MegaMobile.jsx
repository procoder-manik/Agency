'use client';
import { ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';
import { A, Featured } from './MegaMenu';

const Icon = dynamic(() => import('./Icon'), { ssr: false });

/* The phone menu entry: tap the label to open its links. */
export function MegaMobile({ n, open, onToggle, onGo }) {
  const m = n.mega;
  return (
    <div className="rounded-2xl">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-2xl font-semibold text-ink hover:bg-raised">
        {n.label}<ChevronDown size={20} className={cn('text-muted transition', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="mb-2 space-y-4 px-2 pb-2 pt-1">
          {n.href && n.href !== '#' && <A href={n.href} onGo={onGo} className="block rounded-xl px-3 py-2 text-sm font-semibold text-signal">Open {n.label} →</A>}
          {(m.tabs || []).map((t) => (
            <details key={t.id} className="mm-fold">
              <summary>{t.flag && <span aria-hidden="true">{t.flag}</span>}{t.name}<em>{t.items.length}</em></summary>
              <ul>{[...t.items, ...(t.pages || [])].map((x) => <li key={x.href}><A href={x.href} onGo={onGo}><span>{x.label}</span><small>{x.desc}</small></A></li>)}</ul>
            </details>
          ))}
          {(m.columns || []).map((c, i) => (
            <div key={`${c.title}-${i}`}>
              {c.title && <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{c.title}</p>}
              {c.items.map((it) => (
                <A key={it.label} href={it.href} onGo={onGo} className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-raised">
                  {it.icon && <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-surface text-signal"><Icon name={it.icon} size={15} /></span>}
                  <span className="min-w-0"><span className="block text-base font-medium text-ink">{it.label}</span>{it.desc && <span className="block text-xs text-muted">{it.desc}</span>}</span>
                </A>
              ))}
            </div>
          ))}
          {m.featured && <Featured f={m.featured} onGo={onGo} />}
          {m.bottom?.length > 0 && <div className="flex flex-wrap gap-x-5 gap-y-2 px-3">{m.bottom.map((b) => <A key={b.label} href={b.href} onGo={onGo} className="text-sm font-semibold text-signal">{b.label}</A>)}</div>}
        </div>
      )}
    </div>
  );
}
