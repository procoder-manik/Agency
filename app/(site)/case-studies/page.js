import { seoMeta, fillText } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getCaseStudies, getAllSettings, getPageSeo, getSystemPage } from '@/lib/data';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';
import CaseExplorer from '@/components/site/CaseExplorer';
import PixelEdge from '@/components/site/agency/PixelEdge';
import { Facts } from '@/components/site/agency/Story';
import { sectorOf, sectorsIn } from '@/lib/sectors';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { caseStudiesOn } from '@/lib/features';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import NextChapter from '@/components/site/agency/NextChapter';
import ClosingBand from '@/components/site/agency/ClosingBand';

/* What a card shows. The full story stays on its own page. */
const card = (c) => ({ slug: c.slug, title: c.title, client: c.client, industry: c.industry, duration: c.duration, summary: c.summary, challengeIntro: c.challengeIntro, resultsIntro: c.resultsIntro, metrics: (c.metrics || []).slice(0, 3), scrollImage: c.scrollImage, cover: c.scrollImage ? '' : c.cover, sector: sectorOf(c.industry) });
const HONEST = [
  ['What we show', 'Things you can count on the live site: pages, places, languages, products. Open the link and check us.'],
  ['What we leave out', 'Traffic, leads and sales belong to the client. We share them only when the client says yes.'],
  ['What we never do', 'Borrow a result, round it up, or promise you the same one. Your town and your trade are different.'],
];

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  const [{ home }, own] = await Promise.all([getAllSettings(), getPageSeo('caseStudies')]);
  return seoMeta(own, { title: 'Web design and SEO case studies', description: fillText(home.caseStudies?.intro, 'What each client had before, what we built and what changed, from plumbers and dentists to law firms.'), path: '/case-studies' , ogKind: 'case' });
}

export default async function CaseStudiesPage() {
  const [{ site, home }, list, sp] = await Promise.all([getAllSettings(), getCaseStudies(), getSystemPage('caseStudies')]);
  if (!caseStudiesOn(site) || !pageLive(sp)) notFound();
  return (
    <>
      <JsonLd builtin="caseStudies" data={buildGraph(site, [crumbs([['Home', '/'], ['Case studies', '/case-studies']]), {
        '@type': 'CollectionPage', name: 'Case studies', url: `${siteUrl()}/case-studies`,
        mainEntity: { '@type': 'ItemList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/case-studies/${c.slug}`, name: c.title })) },
      }])} />
      <SystemSections layout={layoutOf('caseStudies', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || home.caseStudies?.heading || 'Case studies'} intro={b.text || home.caseStudies?.intro} shape="chart" />,
        list: () => (
          <section className="pb-28 pt-14 sm:pt-20">
            <div className="shell">
              <h2 className="sr-only">Client stories</h2>
              {list.length ? <><Facts big className="mb-14" items={[['client stories', list.length], ['kinds of business', sectorsIn(list).length], ['invented numbers', '0']]} /><CaseExplorer list={list.map(card)} tabs={sectorsIn(list)} /></> : <p className="text-[1.2rem]">The first client stories are being written.</p>}
            </div>
          </section>
        ),
        honest: (b) => (
          <section className="section relative bg-raised/60"><PixelEdge /><div className="shell">
            <h2 className="h-section max-w-[16ch]">{b.heading || 'Numbers you can check yourself'}</h2>{b.text && <p className="lede mt-5">{b.text}</p>}
            <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">{HONEST.map(([t, d]) => <li key={t} className="line-card !pt-5"><h3 className="font-display text-[1.5rem] font-medium leading-tight text-ink">{t}</h3><p className="mt-3 text-[1.08rem]">{d}</p></li>)}</ul>
          </div></section>
        ),
        cta: (b) => <><NextChapter from="/case-studies" /><ClosingBand heading={b.heading || 'Want results like these for your business?'} label={b.label || 'Start a project'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} /></>,
      }} />
    </>
  );
}
