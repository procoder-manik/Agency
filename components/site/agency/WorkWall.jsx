import Link from '@/components/site/QuickLink';
import { cropped } from '@/lib/img';

const shot = (p) => [p.scrollImage, p.bannerImage].find((x) => x && !x.startsWith('/seed/')); // the drawn placeholders stay out

/* A leaning wall of real client sites, three rows sliding against each other. Stops under the pointer so a site can be opened.
   Every published project joins by itself unless its "Show in the home page slider" switch is off. */
export default function WorkWall({ projects = [], max, count }) {
  const list = projects.filter((p) => p.onWall !== false && shot(p)).slice(0, Number(max) > 0 ? Number(max) : 24);
  if (list.length < 3) return null;
  // A short row repeats its sites, so it always fills a wide screen.
  const rows = [0, 1, 2].map((r) => { const own = list.filter((_, i) => i % 3 === r); return Array.from({ length: Math.ceil(6 / own.length) }, () => own).flat(); });
  return (
    <div className="wall relative overflow-hidden" data-noreveal>
      <div className="wall-plane">
        {rows.map((row, r) => (
          <div key={r} className="wall-row" style={{ '--t': `${Math.round(row.length * (10.4 + r * 2.3))}s`, animationDirection: r === 1 ? 'reverse' : 'normal' }}>
            {[0, 1].map((k) => (
              <div key={k} className="wall-set" aria-hidden={k === 1}>
                {row.map((p, i) => (
                  <Link key={i} href={`/portfolio/${p.slug}`} tabIndex={k === 1 ? -1 : undefined} className="wall-tile group" aria-label={`${p.title}, ${p.industry}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cropped(shot(p), 560, 360)} alt="" width="560" height="360" loading="lazy" decoding="async" />
                    <span className="wall-name">{p.title}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="shell pointer-events-none absolute inset-x-0 bottom-0 pb-8">
        <Link href="/portfolio" className="btn pointer-events-auto bg-white text-[#160A3E] hover:bg-[#E9E2FF]">Open all {count} projects</Link>
      </div>
    </div>
  );
}
