import Link from 'next/link';
import { cropped } from '@/lib/img';

/* A leaning wall of real client sites, three rows sliding against each other. Stops under the pointer so a site can be opened. */
export default function WorkWall({ projects = [], count }) {
  const list = projects.filter((p) => /^https:\/\/res\.cloudinary/.test(p.scrollImage || '')).slice(0, 18);
  if (list.length < 9) return null;
  const rows = [0, 1, 2].map((r) => list.filter((_, i) => i % 3 === r));
  return (
    <div className="wall relative overflow-hidden" data-noreveal>
      <div className="wall-plane">
        {rows.map((row, r) => (
          <div key={r} className="wall-row" style={{ '--t': `${62 + r * 14}s`, animationDirection: r === 1 ? 'reverse' : 'normal' }}>
            {[0, 1].map((k) => (
              <div key={k} className="wall-set" aria-hidden={k === 1}>
                {row.map((p) => (
                  <Link key={p.slug} href={`/portfolio/${p.slug}`} tabIndex={k === 1 ? -1 : undefined} className="wall-tile group" aria-label={`${p.title}, ${p.industry}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cropped(p.scrollImage, 560, 360)} alt="" width="560" height="360" loading="lazy" decoding="async" />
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
