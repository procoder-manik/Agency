import Link from '@/components/site/QuickLink';
import { notFound } from 'next/navigation';
import { getPost, getPosts, getCategories, getSettings, getServicePages } from '@/lib/data';
import { renderMarkdown } from '@/lib/markdown';
import PostCard from './PostCard';
import Blocks from './blocks/Blocks';
import ReadingProgress from './ReadingProgress';
import RichText from './RichText';
import ShareLinks from './ShareLinks';
import { DesktopToc, MobileToc } from './PostToc';
import WhenHeaderLeaves from './WhenHeaderLeaves';
import JsonLd from './JsonLd';
import PixelField from './agency/PixelField';
import PxFrame, { Go } from './agency/PxFrame';
import { Crumbs } from './agency/Story';
import ClosingBand from './agency/ClosingBand';
import { buildGraph, crumbs, postNode, faqNode, faqFromMarkdown } from '@/lib/schema';
import { fmtDate, readingTime, siteUrl } from '@/lib/utils';

export const hasBangla = (p) => Boolean(p?.bn?.title?.trim() && p?.bn?.content?.trim());

/* Tells Google which address holds which language. */
export const postLanguages = (p) => (hasBangla(p) ? { en: `/blog/${p.slug}`, bn: `/blog/${p.slug}/bn`, 'x-default': `/blog/${p.slug}` } : undefined);

const WORDS = {
  en: { toc: 'On this page', all: 'All posts', here: 'This post', read: (n) => `${n} min read`, share: 'Share this post', by: (n) => `Written by ${n}`, work: 'Work with us', more: 'Keep reading', ctaHead: 'Want this done for you?', ctaText: 'Tell us where your site stands today. We reply within one working day.', ctaLabel: 'Book a free call', prices: 'See the prices', older: 'Previous article', newer: 'Next article', updated: (d) => `Updated ${d}`, helpHead: 'We do this for clients', details: 'See the service', author: 'About the author' },
  bn: { toc: 'এই লেখায় আছে', all: 'সব লেখা', here: 'এই লেখা', read: (n) => `পড়তে ${n.toLocaleString('bn-BD')} মিনিট`, share: 'লেখাটি শেয়ার করুন', by: (n) => `লিখেছে ${n}`, work: 'আমাদের সাথে কাজ করুন', more: 'আরও পড়ুন', ctaHead: 'কাজটা আমরা করে দিই?', ctaText: 'আপনার সাইট এখন কী অবস্থায় আছে জানান। এক কর্মদিবসের মধ্যে উত্তর পাবেন।', ctaLabel: 'ফ্রি কল বুক করুন', prices: 'দাম দেখুন', older: 'আগের লেখা', newer: 'পরের লেখা', updated: (d) => `হালনাগাদ ${d}`, helpHead: 'এই কাজটা আমরা করে দিই', details: 'সার্ভিসটি দেখুন', author: 'লেখক সম্পর্কে' },
};

/* The service that belongs to a topic, offered beside the text. */
const SERVICE_OF = { seo: 'local-seo', 'web-development': 'business-website-design', marketing: 'google-ads', 'ai-automation': 'ai-chatbot', video: 'video-editing', guides: 'website-care' };
/* How close another article is: shared tags count most, then the same topic, then how new it is. */
const near = (p) => (x) => (x.tags || []).filter((t) => (p.tags || []).includes(t)).length * 3 + (x.category === p.category ? 2 : 0);

/* One article. lang "bn" shows the Bangla version at /blog/<slug>/bn. */
export default async function PostView({ slug, lang = 'en' }) {
  const [base, cats, site] = await Promise.all([getPost(slug), getCategories(), getSettings('site')]);
  if (!base || (lang === 'bn' && !hasBangla(base))) notFound();
  const bn = lang === 'bn'; const t = WORDS[lang];
  const p = bn ? { ...base, ...base.bn, excerpt: base.bn.excerpt || '' } : base;
  const path = `/blog/${p.slug}${bn ? '/bn' : ''}`;
  const [posts, services] = await Promise.all([getPosts(), getServicePages()]);
  const line = posts.filter((x) => (x.kind || 'article') === (p.kind || 'article')); const at = line.findIndex((x) => x.slug === p.slug); const newer = at > 0 ? line[at - 1] : null; const older = at >= 0 ? line[at + 1] : null;
  const score = near(p); const more = posts.filter((x) => x.slug !== p.slug).map((x, i) => [score(x), i, x]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3).map((x) => x[2]);
  const help = services.find((x) => x.slug === SERVICE_OF[p.category]);
  const changed = p.updatedAt && p.createdAt && new Date(p.updatedAt) - Math.max(new Date(p.createdAt), new Date(p.publishedAt)) > 864e5 * 2 ? p.updatedAt : null; const day = (d) => (bn ? new Date(d).toLocaleDateString('bn-BD', { month: 'long', day: 'numeric', year: 'numeric' }) : fmtDate(d, { month: 'long', day: 'numeric', year: 'numeric' }));
  const to = (x) => `/blog/${x.slug}${bn && hasBangla(x) ? '/bn' : ''}`; const nameOf = (x) => (bn && hasBangla(x) ? x.bn.title : x.title);
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  const c = catMap[p.category];
  const { html, toc } = renderMarkdown(p.content);
  const url = `${siteUrl()}${path}`;
  const langNav = hasBangla(base) ? (
    <nav id="post-lang" aria-label="Language" className="inline-flex rounded-lg bg-raised p-1 text-[0.95rem] font-medium">
      {[['en', 'English', ''], ['bn', 'বাংলা', '/bn']].map(([k, label, end]) => <Link key={k} href={`/blog/${p.slug}${end}`} hrefLang={k} lang={k} aria-current={lang === k ? 'true' : undefined} className={`rounded-md px-4 py-1.5 transition-colors ${lang === k ? 'bg-white text-[#160A3E]' : 'hover:text-ink'}`}>{label}</Link>)}
    </nav>
  ) : null;

  return (
    <article lang={lang} className={bn ? 'bn-text' : undefined}>
      <ReadingProgress />
      <JsonLd item={p} data={buildGraph(site, [crumbs([['Home', '/'], ['Blog', '/blog'], ...(c ? [[c.name, `/blog/category/${c.slug}`]] : []), [p.title, path]]), { ...postNode(p), '@id': `${url}#post`, mainEntityOfPage: url, inLanguage: lang }, faqNode(faqFromMarkdown(p.content).length ? faqFromMarkdown(p.content) : (p.aiMeta?.faq || []).map((f) => ({ q: f.q, a: f.a })))])} />
      <header data-theme="dark" className="relative overflow-hidden bg-base text-body">
        <PixelField className="pxf-corner" />
        <div className="shell relative max-w-5xl pb-14 pt-32 sm:pb-16 sm:pt-40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Crumbs items={[[t.all, '/blog'], ...(c ? [[c.name, `/blog/category/${c.slug}`]] : []), [t.here, path]]} />
            {langNav}
          </div>
          <h1 className={`mt-9 text-[clamp(2.3rem,5.2vw,4.3rem)] font-medium ${bn ? '' : 'leading-[1.02] tracking-[-0.03em]'}`}>{p.title}</h1>
          {p.excerpt && <p className="mt-6 max-w-3xl text-xl leading-relaxed">{p.excerpt}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            {c && <Link href={`/blog/category/${c.slug}`} className="inline-flex items-center gap-2 font-medium text-ink hover:underline"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c.color }} />{c.name}</Link>}
            {p.kind === 'update' && <span className="text-ink">Daily update</span>}
            <time dateTime={p.publishedAt}>{day(p.publishedAt)}</time>
            {changed && <time dateTime={changed}>{t.updated(day(changed))}</time>}
            <span>{t.read(readingTime(p.content))}</span>
          </div>
        </div>
      </header>
      {p.cover && (
        <div data-theme="dark" className="bg-base pb-14">
          <div className="shell max-w-5xl"><div className="group"><PxFrame src={p.cover} width={1400} aspect="aspect-[16/9]" eager className="px-big px-full" /></div></div>
        </div>
      )}
      <div className="shell grid max-w-6xl gap-12 py-16 lg:grid-cols-[220px_1fr] xl:max-w-[84rem] xl:grid-cols-[220px_minmax(0,1fr)_230px]">
        <aside className="hidden lg:block"><DesktopToc label={t.toc} items={toc} above={langNav && <WhenHeaderLeaves targetId="post-lang">{langNav}</WhenHeaderLeaves>} /></aside>
        <div className="min-w-0 max-w-[70ch] xl:justify-self-center">
          <MobileToc label={t.toc} items={toc} />
          <div className="prose-site prose-lg" dangerouslySetInnerHTML={{ __html: html }} />
          {p.tags?.length > 0 && <div className="mt-12 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">#{t}</span>)}</div>}
          <div className="mt-12 border-t border-line pt-7 xl:hidden"><p className="mb-4 font-display text-[1.4rem] font-medium text-ink">{t.share}</p><ShareLinks url={url} title={p.title} /></div>
          {help && (
            <Link href={`/services/${help.slug}`} className="post-help group"><span><small>{t.helpHead}</small><b>{help.name}</b><span>{help.summary}</span></span><Go /></Link>
          )}
          <section className="post-by" aria-label={t.author}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={site.avatar} alt="" width="80" height="80" />
            <div>
              <p className="font-display text-[1.4rem] font-medium leading-tight text-ink">{t.by(site.name)}</p>
              <RichText as="p" html={site.footerNote} tokens={{ year: new Date().getFullYear(), site: site.name }} className="mt-2" />
              <p className="mt-3 flex flex-wrap gap-x-6 font-semibold"><Link href="/about" className="inline-block py-1.5 text-signal hover:underline">{t.author}</Link><Link href="/contact" className="inline-block py-1.5 text-signal hover:underline">{t.work}</Link></p>
            </div>
          </section>
        </div>
        <aside className="hidden xl:block">
          <div className="sticky top-28 space-y-4">
            <div className="post-side"><p>{t.share}</p><ShareLinks rail url={url} title={p.title} /></div>
            <div className="post-side-cta" data-theme="dark">
              <small>{help ? t.helpHead : t.ctaHead}</small>
              <b>{help ? help.name : t.work}</b>
              <Link href="/contact" className="btn-primary btn-sm">{t.ctaLabel}</Link>
              <Link href={help ? `/services/${help.slug}` : '/pricing'} className="post-side-more">{help ? t.details : t.prices}</Link>
            </div>
          </div>
        </aside>
      </div>
      {(older || newer) && (
        <nav className="post-turn" aria-label={`${t.older}, ${t.newer}`}>
          {older ? <Link href={to(older)} rel="prev" className="group"><small>{t.older}</small><b>{nameOf(older)}</b></Link> : <span />}
          {newer ? <Link href={to(newer)} rel="next" className="group is-next"><small>{t.newer}</small><b>{nameOf(newer)}</b></Link> : <span />}
        </nav>
      )}
      <Blocks blocks={p.blocks} />
      {more.length > 0 && (
        <section className="section bg-raised/60">
          <div className="shell">
            <h2 className="h-section mb-12">{t.more}</h2>
            <div className="work-grid work-3">{more.map((m) => <div key={m.slug}><PostCard post={m} cats={catMap} /></div>)}</div>
          </div>
        </section>
      )}
      <ClosingBand heading={t.ctaHead} text={t.ctaText} label={t.ctaLabel} second={{ label: t.prices, href: '/pricing' }} />
    </article>
  );
}
