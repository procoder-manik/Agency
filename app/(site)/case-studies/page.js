import { seoMeta, fillText } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getCaseStudies, getAllSettings, getPageSeo, getSystemPage } from '@/lib/data';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';
import CaseGrid from '@/components/site/CaseGrid';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { caseStudiesOn } from '@/lib/features';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import NextChapter from '@/components/site/agency/NextChapter';
import ClosingBand from '@/components/site/agency/ClosingBand';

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
              {list.length ? <CaseGrid list={list} /> : <p className="text-[1.2rem]">The first client stories are being written.</p>}
            </div>
          </section>
        ),
        cta: (b) => <><NextChapter from="/case-studies" /><ClosingBand heading={b.heading || 'Want results like these for your business?'} label={b.label || 'Start a project'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} /></>,
      }} />
    </>
  );
}
