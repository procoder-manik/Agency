import Link from '@/components/site/QuickLink';
import { fmtDate, readingTime } from '@/lib/utils';
import PostCover from './agency/PostCover';
import PxFrame, { Go } from './agency/PxFrame';

/* One article. large: the first one on the blog, picture beside the text. */
export default function PostCard({ post: p, cats = {}, large }) {
  const c = cats[p.category];
  return (
    <article className={`pic-card group ${large ? 'pic-wide' : ''}`}>
      <PxFrame src={p.cover} width={large ? 1200 : 800} aspect="aspect-[16/9]" className={p.cover ? 'px-full' : undefined} eager={large}>{p.cover ? null : <PostCover post={p} title={false} />}</PxFrame>
      <div className="pic-cap">
        <div className="min-w-0">
          <p className="post-meta">
            {c && <Link href={`/blog/category/${c.slug}`}><i style={{ background: c.color }} aria-hidden="true" />{c.name}</Link>}
            <span>{fmtDate(p.publishedAt, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span>{readingTime(p.content)} min read</span>
            {p.bn?.title && p.bn?.content && <Link href={`/blog/${p.slug}/bn`} lang="bn" hrefLang="bn">বাংলা</Link>}
          </p>
          <h3 className="pic-name"><Link href={`/blog/${p.slug}`} className="pic-link">{p.title}</Link></h3>
          {p.excerpt && <p className="pic-text">{p.excerpt}</p>}
          {large && <Go />}
        </div>
        {!large && <Go />}
      </div>
    </article>
  );
}
