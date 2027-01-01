import Link from '@/components/site/QuickLink';
import PostCard from './PostCard';
import PageHead from './agency/PageHead';
import { fmtDate } from '@/lib/utils';

/* part: 'intro' (heading and categories), 'posts' (every post) or empty for both (category pages). */
export default function BlogIndex({ posts, updates, cats, active, title, intro, part }) {
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  // Newest first, always: posts arrive sorted by publish date, and the latest one gets the large card.
  const [featured, ...rest] = posts;
  return (
    <>
      {part !== 'posts' && (
        <PageHead title={title} intro={intro} shape="article" crumbs={active ? [['Home', '/'], ['Blog', '/blog'], [title, `/blog/category/${active}`]] : undefined}>
          <nav className="mt-10 flex flex-wrap gap-2" aria-label="Categories">
            <Pill href="/blog" on={!active}>All posts</Pill>
            {cats.map((c) => <Pill key={c.slug} href={`/blog/category/${c.slug}`} on={active === c.slug} color={c.color}>{c.name}</Pill>)}
          </nav>
        </PageHead>
      )}
      {part !== 'intro' && (
        <section className="pb-28 pt-14 sm:pt-20">
          <div className="shell">
            <h2 className="sr-only">All articles</h2>
            {featured ? <PostCard post={featured} cats={catMap} large /> : <p className="text-[1.1rem]">Nothing here yet. <Link href="/blog" className="font-semibold text-signal hover:underline">See all posts</Link></p>}
            {rest.length > 0 && <div className="work-grid mt-20 lg:mt-28">{rest.map((p) => <div key={p.slug}><PostCard post={p} cats={catMap} /></div>)}</div>}
            {updates?.length > 0 && (
              <div className="mt-24 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
                <h2 className="h-part">Daily updates</h2>
                <ul className="divide-y divide-line border-y border-line">
                  {updates.map((u) => (
                    <li key={u.slug} className="py-5">
                      <p className="text-muted">{fmtDate(u.publishedAt, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      <Link href={`/blog/${u.slug}`} className="mt-1 block font-display text-[1.35rem] font-medium leading-snug text-ink hover:text-signal">{u.title}</Link>
                      {u.excerpt && <p className="mt-1 line-clamp-2 text-muted">{u.excerpt}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

function Pill({ href, on, color, children }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[1rem] font-medium transition ${on ? 'border-ink bg-ink text-base' : 'border-line text-body hover:border-ink/40 hover:text-ink'}`}>
      {color && <span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: color }} />}{children}
    </Link>
  );
}
