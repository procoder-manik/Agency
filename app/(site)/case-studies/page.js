import { seoMeta } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getCaseStudies, getAllSettings, getPageSeo, getSystemPage } from '@/lib/data';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { caseStudiesOn } from '@/lib/features';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  const [{ home }, own] = await Promise.all([getAllSettings(), getPageSeo('caseStudies')]);
  return seoMeta(own, { title: home.caseStudies?.heading || 'Case studies', description: home.caseStudies?.intro, path: '/case-studies' , ogKind: 'case' });
}

export default async function CaseStudiesPage() {
  const [{ site, home }, list, sp] = await Promise.all([getAllSettings(), getCaseStudies(), getSystemPage('caseStudies')]);
  if (!caseStudiesOn(site) || !pageLive(sp)) notFound();
  const [first, ...rest] = list;
  return (
    <>
      <JsonLd builtin="caseStudies" data={buildGraph(site, [crumbs([['Home', '/'], ['Case studies', '/case-studies']]), {
        '@type': 'CollectionPage', name: 'Case studies', url: `${siteUrl()}/case-studies`,
        mainEntity: { '@type': 'ItemList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/case-studies/${c.slug}`, name: c.title })) },
      }])} />
      <SystemSections layout={layoutOf('caseStudies', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || home.caseStudies?.heading || 'Case studies'} intro={b.text || home.caseStudies?.intro} />,
        list: () => (
          <section className="pb-28 pt-16">
            <div className="shell space-y-8">
              {first ? <CaseStudyCard c={first} variant="feature" /> : <p className="rounded-2xl border border-dashed border-line p-12 text-center text-muted">Case studies are on the way.</p>}
              {rest.length > 0 && <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{rest.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>}
            </div>
          </section>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Want results like these for your business?'} label={b.label || 'Start a project'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} />,
      }} />
    </>
  );
}
