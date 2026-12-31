import { getProjects, getSettings, getPageSeo, getSystemPage, getCaseStudies } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive, fill } from '@/lib/system-pages';

import { seoMeta } from '@/lib/seo';
import PortfolioGrid from '@/components/site/PortfolioGrid';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl, only } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import SectionHead from '@/components/site/SectionHead';
import Link from '@/components/site/QuickLink';
import NextChapter from '@/components/site/agency/NextChapter';
import { headShots } from '@/lib/img';
import { caseStudiesOn } from '@/lib/features';

/* What a card, the filters and the search use. The rest of a project stays on the server. */
const CARD = ['slug', 'title', 'industry', 'summary', 'services', 'technologies', 'platformType', 'cms', 'duration', 'startDate', 'endDate', 'liveUrl', 'scrollImage', 'bannerImage', 'imageAlt'];

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('portfolio'), { title: 'Web design portfolio: client websites', description: 'Websites we designed and built on WordPress, Shopify, Webflow and custom code, for clinics, trades, law firms, shops and agencies. Open any of them live.', path: '/portfolio' , ogKind: 'page' });
}

export default async function PortfolioPage() {
  const [projects, site, sp, stories] = await Promise.all([getProjects(), getSettings('site'), getSystemPage('portfolio'), getCaseStudies()]);
  const cases = caseStudiesOn(site) ? stories.slice(0, 3) : [];
  if (!pageLive(sp)) notFound();
  return (
    <>
      <JsonLd builtin="portfolio" data={buildGraph(site, [crumbs([['Home', '/'], ['Portfolio', '/portfolio']]), {
        '@type': 'CollectionPage', name: 'Portfolio', url: `${siteUrl()}/portfolio`,
        mainEntity: { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/portfolio/${p.slug}`, name: p.title })) },
      }])} />
      <SystemSections layout={layoutOf('portfolio', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || 'Selected work'} intro={fill(b.text || '{count} sites across law, healthcare, agencies, retail and more. Open one to see how it was made.', { count: projects.length })} shape="browser" shots={headShots(projects)} />,
        grid: (b) => <section className="pb-28 pt-14 sm:pt-20"><div className="shell"><h2 className="sr-only">All client websites</h2><PortfolioGrid projects={only(projects, CARD)} look={b.cardLook} perPage={b.perPage} /></div></section>,
        cases: (b) => cases.length > 0 && (
          <section className="section bg-raised/60">
            <div className="shell">
              <SectionHead title={b.heading || 'The story behind a few of them'} intro={b.text || 'What was wrong, what we built and what changed.'}><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead>
              <div className="odd-last grid gap-6 md:grid-cols-2 xl:grid-cols-3">{cases.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>
            </div>
          </section>
        ),
        cta: (b) => <><NextChapter from="/portfolio" /><ClosingBand heading={b.heading || 'Yours could be next on this page'} label={b.label || 'Start a project'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} /></>,
      }} />
    </>
  );
}
