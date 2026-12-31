import Link from '@/components/site/QuickLink';
import { ArrowRight } from 'lucide-react';
import { getKnowledge, getSettings, getPageSeo, getSystemPage } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive, fill } from '@/lib/system-pages';

import { seoMeta } from '@/lib/seo';
import { buildGraph, crumbs } from '@/lib/schema';
import { buildHelp, snippet } from '@/lib/help';
import { siteUrl } from '@/lib/utils';
import JsonLd from '@/components/site/JsonLd';
import HelpSearch from '@/components/site/HelpSearch';
import PageHead from '@/components/site/agency/PageHead';
import { Go } from '@/components/site/agency/PxFrame';
import ClosingBand from '@/components/site/agency/ClosingBand';


export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('help'), { title: 'Help center: websites, SEO, billing', description: 'Search answers about web design, SEO, automation, maintenance, pricing, billing and how we work together.', path: '/help' , ogKind: 'page' });
}

/* Every answer taught in Admin > AI IQ (with "Show in the Help center" on) becomes an article here, grouped by topic. */
export default async function HelpPage() {
  const [all, site, sp] = await Promise.all([getKnowledge(), getSettings('site'), getSystemPage('help')]);
  if (!pageLive(sp)) notFound();
  const { articles, topics } = buildHelp(all);
  const index = articles.map((a) => ({ slug: a.slug, question: a.question, answer: a.answer, snippet: snippet(a.answer), topic: a.topic, keywords: a.keywords }));
  const popular = articles.filter((a) => a.order < 3).slice(0, 6);
  return (
    <>
      <JsonLd builtin="help" data={buildGraph(site, [crumbs([['Home', '/'], ['Help center', '/help']]), { '@type': 'CollectionPage', name: 'Help center', url: `${siteUrl()}/help`, about: { '@id': `${siteUrl()}/#business` } }])} />
      <SystemSections layout={layoutOf('help', sp)} tops={['search']} parts={{
        search: (b) => (
          <>
            <PageHead title={b.heading || 'How can we help?'} intro={fill(b.text || 'Answers about every service, from price and timelines to billing and support. {count} answers and counting.', { count: articles.length })} shape="question" />
            <section className="relative z-10 pb-14 pt-12"><div className="shell max-w-5xl"><HelpSearch index={index} /></div></section>
          </>
        ),
        topics: () => (
            <section className="pb-20">
              <div className="shell max-w-5xl">
                <h2 className="h-part mb-8">Browse by topic</h2>
                <div className="grid gap-x-8 sm:grid-cols-2">
                  {topics.map((t) => (
                    <div key={t.slug} className="row-card group">
                      <div className="min-w-0">
                        <h3 className="pic-name"><Link href={`/help/topic/${t.slug}`} className="pic-link">{t.name}</Link></h3>
                        <p className="pic-meta">{t.articles.length} answer{t.articles.length === 1 ? '' : 's'}</p>
                        <p className="pic-text">{t.articles[0]?.question}</p>
                      </div>
                      <Go />
                    </div>
                  ))}
                </div>

                {popular.length > 0 && (<>
                  <h2 className="h-part mb-6 mt-20">Popular questions</h2>
                  <ul className="bst-list !mt-0 !max-w-none">
                    {popular.map((a) => <li key={a.slug}><Link href={`/help/${a.slug}`} ><span>{a.question}</span><em className="hidden sm:block">{a.topic}</em><ArrowRight size={18} className="ml-auto sm:ml-0" aria-hidden="true" /></Link></li>)}
                  </ul>
                </>)}
              </div>
            </section>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Did not find your answer?'} text="Ask the chat or send a message. We reply within one working day." label={b.label || 'Ask us'} href={b.href || '/contact'} second={{ label: 'All FAQs', href: '/faq' }} />,
      }} />
    </>
  );
}
