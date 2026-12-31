import Link from '@/components/site/QuickLink';
import PxFrame, { Go } from './agency/PxFrame';

const STATUS = { live: 'Live', beta: 'Beta', 'coming-soon': 'Coming soon' };

/* One of your own products. With a landing page it opens that page on your site; otherwise the app link in a new tab. */
export default function AppCard({ app: a }) {
  const inside = a.landing ? `/${a.landing}` : ''; const href = inside || a.url || '';
  const body = (
    <>
      {a.image && <PxFrame src={a.image} alt={`${a.name} screenshot`} aspect="aspect-[16/10]" />}
      <div className="pic-cap">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {a.logo && <img src={a.logo} alt="" className="h-10 w-10 rounded-md object-cover" loading="lazy" />}
            <h3 className="pic-name">{a.name}</h3>
          </div>
          <p className="pic-meta">{[a.category, STATUS[a.status] || STATUS.live].filter(Boolean).join(', ')}</p>
          {(a.tagline || a.description) && <p className="pic-text">{a.tagline || a.description}</p>}
        </div>
        {href && <Go />}
      </div>
    </>
  );
  const cls = 'pic-card group';
  if (inside) return <Link href={inside} className={cls}>{body}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>;
  return <div className={cls}>{body}</div>;
}
