import { getProjects, getSettings, getPageSeo, getSystemPage, getCaseStudies } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive, fill } from '@/lib/system-pages';

import { seoMeta } from '@/lib/seo';
import PortfolioGrid from '@/components/site/PortfolioGrid';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import SectionHead from '@/components/site/SectionHead';
import Link from 'next/link';
import { caseStudiesOn } from '@/lib/features';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('portfolio'), { title: 'Portfolio', description: 'Websites we have designed and built on WordPress, Shopify, Webflow and custom code.', path: '/portfolio' , ogKind: 'page' });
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
        intro: (b) => <PageHead title={b.heading || 'Selected work'} intro={fill(b.text || '{count} sites across law, healthcare, agencies, retail and more. Hover any screenshot to scroll the whole page.', { count: projects.length })} />,
        grid: (b) => <section className="pb-24 pt-14"><div className="shell"><PortfolioGrid projects={projects} look={b.cardLook} perPage={b.perPage} /></div></section>,
        cases: (b) => cases.length > 0 && (
          <section className="section bg-raised/60">
            <div className="shell">
              <SectionHead title={b.heading || 'The story behind a few of them'} intro={b.text || 'What was wrong, what we built and what changed.'}><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{cases.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>
            </div>
          </section>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Yours could be next on this page'} label={b.label || 'Start a project'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} />,
      }} />
    </>
  );
}
