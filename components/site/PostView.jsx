import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts, getCategories, getSettings } from '@/lib/data';
import { renderMarkdown } from '@/lib/markdown';
import PostCard from './PostCard';
import Blocks from './blocks/Blocks';
import ReadingProgress from './ReadingProgress';
import RichText from './RichText';
import ShareLinks from './ShareLinks';
import { DesktopToc, MobileToc } from './PostToc';
import JsonLd from './JsonLd';
import PixelField from './agency/PixelField';
import PostCover from './agency/PostCover';
import ClosingBand from './agency/ClosingBand';
import { buildGraph, crumbs, postNode, faqNode, faqFromMarkdown } from '@/lib/schema';
import { fmtDate, readingTime, siteUrl } from '@/lib/utils';

export const hasBangla = (p) => Boolean(p?.bn?.title?.trim() && p?.bn?.content?.trim());

/* Tells Google which address holds which language. */
export const postLanguages = (p) => (hasBangla(p) ? { en: `/blog/${p.slug}`, bn: `/blog/${p.slug}/bn`, 'x-default': `/blog/${p.slug}` } : undefined);

const WORDS = {
  en: { all: 'All posts', read: (n) => `${n} min read`, share: 'Share this post', by: (n) => `Written by ${n}`, work: 'Work with us', more: 'Keep reading', ctaHead: 'Want this done for you?', ctaText: 'Tell us where your site stands today. We reply within one working day.', ctaLabel: 'Book a free call', prices: 'See the prices' },
  bn: { all: 'সব লেখা', read: (n) => `পড়তে ${n.toLocaleString('bn-BD')} মিনিট`, share: 'লেখাটি শেয়ার করুন', by: (n) => `লিখেছে ${n}`, work: 'আমাদের সাথে কাজ করুন', more: 'আরও পড়ুন', ctaHead: 'কাজটা আমরা করে দিই?', ctaText: 'আপনার সাইট এখন কী অবস্থায় আছে জানান। এক কর্মদিবসের মধ্যে উত্তর পাবেন।', ctaLabel: 'ফ্রি কল বুক করুন', prices: 'দাম দেখুন' },
};

/* One article. lang "bn" shows the Bangla version at /blog/<slug>/bn. */
export default async function PostView({ slug, lang = 'en' }) {
  const [base, cats, site] = await Promise.all([getPost(slug), getCategories(), getSettings('site')]);
  if (!base || (lang === 'bn' && !hasBangla(base))) notFound();
  const bn = lang === 'bn'; const t = WORDS[lang];
  const p = bn ? { ...base, ...base.bn, excerpt: base.bn.excerpt || '' } : base;
  const path = `/blog/${p.slug}${bn ? '/bn' : ''}`;
  const related = (await getPosts({ category: p.category, exclude: p.slug, limit: 3 }));
  const more = related.length ? related : await getPosts({ exclude: p.slug, limit: 3 });
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  const c = catMap[p.category];
  const { html, toc } = renderMarkdown(p.content);
  const url = `${siteUrl()}${path}`;

  return (
    <article lang={lang} className={bn ? 'bn-text' : undefined}>
      <ReadingProgress />
      <JsonLd item={p} data={buildGraph(site, [crumbs([['Home', '/'], ['Blog', '/blog'], ...(c ? [[c.name, `/blog/category/${c.slug}`]] : []), [p.title, path]]), { ...postNode(p), '@id': `${url}#post`, mainEntityOfPage: url, inLanguage: lang }, faqNode(faqFromMarkdown(p.content).length ? faqFromMarkdown(p.content) : (p.aiMeta?.faq || []).map((f) => ({ q: f.q, a: f.a })))])} />
      <header data-theme="dark" className="relative overflow-hidden bg-base text-body">
        <PixelField className="pxf-corner" />
        <div className="shell relative max-w-5xl pb-14 pt-32 sm:pb-16 sm:pt-40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/blog" className="hover:text-ink">{t.all}</Link>
            {hasBangla(base) && (
              <nav aria-label="Language" className="inline-flex rounded-lg bg-raised p-1 text-[0.95rem] font-medium">
                {[['en', 'English', ''], ['bn', 'বাংলা', '/bn']].map(([k, label, end]) => <Link key={k} href={`/blog/${p.slug}${end}`} hrefLang={k} lang={k} aria-current={lang === k ? 'true' : undefined} className={`rounded-md px-4 py-1.5 transition-colors ${lang === k ? 'bg-white text-[#160A3E]' : 'hover:text-ink'}`}>{label}</Link>)}
              </nav>
            )}
          </div>
          <h1 className={`mt-9 text-[clamp(2.3rem,5.2vw,4.3rem)] font-medium ${bn ? '' : 'leading-[1.02] tracking-[-0.03em]'}`}>{p.title}</h1>
          {p.excerpt && <p className="mt-6 max-w-3xl text-xl leading-relaxed">{p.excerpt}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            {c && <Link href={`/blog/category/${c.slug}`} className="inline-flex items-center gap-2 font-medium text-ink hover:underline"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c.color }} />{c.name}</Link>}
            {p.kind === 'update' && <span className="text-ink">Daily update</span>}
            <time dateTime={p.publishedAt}>{bn ? new Date(p.publishedAt).toLocaleDateString('bn-BD', { month: 'long', day: 'numeric', year: 'numeric' }) : fmtDate(p.publishedAt, { month: 'long', day: 'numeric', year: 'numeric' })}</time>
            <span>{t.read(readingTime(p.content))}</span>
          </div>
        </div>
      </header>
      <div data-theme="dark" className="bg-base">
        <div className="shell max-w-5xl pb-2">
          <div className="aspect-[16/8] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.cover ? <img src={p.cover} alt="" className="h-full w-full object-cover" /> : <PostCover post={p} title={false} />}
          </div>
        </div>
        <div className="h-14" />
      </div>
      <div className="shell grid max-w-6xl gap-12 py-16 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block"><DesktopToc items={toc} /></aside>
        <div className="min-w-0 max-w-[70ch]">
          <MobileToc items={toc} />
          <div className="prose-site prose-lg" dangerouslySetInnerHTML={{ __html: html }} />
          {p.tags?.length > 0 && <div className="mt-12 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">#{t}</span>)}</div>}
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-ink">{t.share}</p>
            <ShareLinks url={url} title={p.title} />
          </div>
          <div className="mt-10 flex gap-5 rounded-2xl border border-line bg-surface p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={site.avatar} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
            <div>
              <p className="font-display text-lg font-semibold text-ink">{t.by(site.name)}</p>
              <RichText as="p" html={site.footerNote} tokens={{ year: new Date().getFullYear(), site: site.name }} className="mt-1 text-[0.95rem] text-muted" />
              <Link href="/contact" className="mt-3 inline-block text-sm font-semibold text-signal hover:underline">{t.work}</Link>
            </div>
          </div>
        </div>
      </div>
      <Blocks blocks={p.blocks} />
      {more.length > 0 && (
        <section className="section border-t border-line">
          <div className="shell">
            <h2 className="h-section mb-12">{t.more}</h2>
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">{more.map((m) => <PostCard key={m.slug} post={m} cats={catMap} />)}</div>
          </div>
        </section>
      )}
      <ClosingBand heading={t.ctaHead} text={t.ctaText} label={t.ctaLabel} second={{ label: t.prices, href: '/pricing' }} />
    </article>
  );
}
