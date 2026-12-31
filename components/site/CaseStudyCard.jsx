import Link from '@/components/site/QuickLink';
import { cn } from '@/lib/utils';
import PxFrame, { Go } from './agency/PxFrame';

const GLOW = ['#00CFFF', '#4B5BFF', '#8B45FF', '#E04BFF'];
const glow = (s = '') => GLOW[[...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % 4];

export function Metric({ m, big, light }) {
  return (
    <div>
      <p className={cn('font-display font-medium leading-none tracking-[-0.03em]', big ? 'text-[2.2rem] sm:text-[2.8rem]' : 'text-[1.9rem]', light ? 'text-white' : 'text-ink')}>{m.after || m.value}</p>
      {m.before && m.after && <p className={cn('mt-2 text-sm', light ? 'text-white/70' : 'text-muted')}>from <span className="line-through decoration-1">{m.before}</span></p>}
      <p className={cn('mt-1.5 text-[0.95rem] leading-snug', light ? 'text-white/80' : 'text-muted')}>{m.label}</p>
    </div>
  );
}

/* One client's story on a dark panel: how it was, how it is now, and the site leaning in from the side.
   variant "feature" = the full width, default = a card in a grid. */
export default function CaseStudyCard({ c, variant, flip }) {
  const metrics = (c.metrics || []).filter((m) => m.label && (m.after || m.value)).slice(0, 3); const wide = variant === 'feature';
  const was = c.challengeIntro || (c.challenges || [])[0]?.title; const now = c.resultsIntro || (metrics[0] && `${metrics[0].after || metrics[0].value} ${metrics[0].label}`);
  return (
    <article data-theme="dark" className={cn('case group', wide ? 'case-wide' : 'case-slim', flip && 'case-flip')} style={{ '--c': glow(c.slug) }}>
      <div className="case-pic"><PxFrame src={c.scrollImage || c.cover} site={Boolean(c.scrollImage)} alt={`${c.client} website`} aspect={wide ? 'aspect-[16/12]' : 'aspect-[16/11]'} /></div>
      <div className="case-text">
        <p className="case-who"><i aria-hidden="true" />{c.client}<span>{[c.industry, c.duration].filter(Boolean).join(', ')}</span></p>
        <h3 className="case-title"><Link href={`/case-studies/${c.slug}`} className="pic-link">{c.title}</Link></h3>
        {wide && c.summary && <p className="mt-5 max-w-[34rem] text-[1.08rem] leading-relaxed">{c.summary}</p>}
        {was && now && <dl className="case-turn"><div><dt>Before</dt><dd>{was}</dd></div><div><dt>Now</dt><dd>{now}</dd></div></dl>}
        <div className="case-foot">
          {metrics.length > 0 && <div className="case-num">{metrics.slice(0, wide ? 3 : 2).map((m) => <p key={m.label}><b>{m.after || m.value}</b> {m.label}</p>)}</div>}
          <Go />
        </div>
      </div>
    </article>
  );
}
