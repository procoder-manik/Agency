import Link from '@/components/site/QuickLink';
import PxFrame, { Go } from './agency/PxFrame';
import { projectDuration } from '@/lib/utils';

export function platformLabel(p) {
  return p.platformType === 'custom' ? 'Custom code' : p.cms || 'CMS';
}

/* A client site: the picture, the name and one line about it. The whole card opens the project.
   look: "card" puts it on a panel. */
export default function ProjectCard({ project: p, priority, look = 'plain', aspect }) {
  const img = p.scrollImage || p.bannerImage; const dur = projectDuration(p);
  let host = ''; try { host = p.liveUrl ? new URL(p.liveUrl).hostname.replace(/^www\./, '') : ''; } catch {}
  return (
    <article className={`pic-card group ${look === 'card' ? 'on-panel' : ''}`}>
      <PxFrame src={img} site={Boolean(p.scrollImage)} alt={p.imageAlt || `${p.title} website`} aspect={aspect} eager={priority} />
      <div className="pic-cap">
        <div className="min-w-0">
          <h3 className="pic-name"><Link href={`/portfolio/${p.slug}`} className="pic-link">{p.title}</Link></h3>
          <p className="pic-meta">{[p.industry, platformLabel(p), dur].filter(Boolean).join(', ')}</p>
          {host && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="pic-live" aria-label={`${host}, the live site of ${p.title}`}>{host}</a>}
        </div>
        <Go />
      </div>
    </article>
  );
}
