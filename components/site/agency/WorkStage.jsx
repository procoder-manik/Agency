'use client';
import { useState } from 'react';
import Link from '@/components/site/QuickLink';
import { Go } from './PxFrame';

/* Client sites standing side by side like books on a shelf. The one you point at opens and its page scrolls by; the others make room.
   On a phone the same sites are a row to swipe. items: [{ slug, title, industry, line, img, small, accent }]. */
export default function WorkStage({ items = [], sectors = [], total = 0 }) {
  const [on, setOn] = useState(0); const [seen, setSeen] = useState([0]); // the long picture is only fetched for a site that was opened
  const open = (i) => { setOn(i); setSeen((s) => (s.includes(i) ? s : [...s, i])); };
  return (
    <>
      <ul className="ws">
        {items.map((p, i) => (
          <li key={p.slug} data-on={i === on || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && open(i)} style={{ '--c': p.accent || '#6228EE' }}>
            <Link href={`/portfolio/${p.slug}`} aria-label={`${p.title} ${p.line || p.industry}`} onFocus={() => open(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="ws-pic"><picture>{seen.includes(i) && <source media="(min-width: 1024px)" srcSet={p.img} />}<img src={p.small} alt="" width="880" height="770" loading="lazy" decoding="async" /></picture></span>
              <span className="ws-spine" aria-hidden="true">{p.title}</span>
              <span className="ws-plate"><span className="min-w-0"><b>{p.title}</b><span className="ws-line">{p.line || p.industry}</span></span><Go /></span>
            </Link>
          </li>
        ))}
      </ul>
      {sectors.length > 0 && (
        <nav className="ws-more" aria-label="Projects by kind of business">
          <p>{total} projects. Find one like yours:</p>
          <ul>{sectors.map((s) => <li key={s.id}><Link href={`/portfolio?for=${s.id}#work`}>{s.name}<sup>{s.n}</sup></Link></li>)}</ul>
        </nav>
      )}
    </>
  );
}
