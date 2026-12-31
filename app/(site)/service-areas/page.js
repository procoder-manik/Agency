import { seoMeta } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getAreas, getServiceAreas, getSettings, getPageSeo, getSystemPage, getServicePages } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';
import { AreaCard } from '@/components/site/ServiceAreaViews';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import { StoryRow } from '@/components/site/agency/Story';
import ClosingBand from '@/components/site/agency/ClosingBand';

export const dynamic = 'force-static';

export const revalidate = 600;

export async function generateMetadata() {
  const own = await getPageSeo('serviceAreas');
  return seoMeta(own, { title: 'Service areas for local business sites', description: 'Website design and SEO for local businesses, by place and trade. Pick a place to see the services, the prices and the sites we have built there.', path: '/service-areas', ogKind: 'page' });
}

export default async function ServiceAreasPage() {
  const [site, areas, pages, sp, services] = await Promise.all([getSettings('site'), getAreas(), getServiceAreas(), getSystemPage('serviceAreas'), getServicePages()]);
  if (!pageLive(sp)) notFound();
  const bySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
  const top = areas.filter((a) => !a.parent || !bySlug[a.parent]);
  const kids = (slug) => areas.filter((a) => a.parent === slug);
  const pagesOf = (slug) => pages.filter((p) => p.area === slug);
  // A place card lists its own pages and the pages of the places inside it.
  const allOf = (a) => [...pagesOf(a.slug), ...kids(a.slug).flatMap((k) => pagesOf(k.slug))];
  const ordered = [...top].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <>
      <JsonLd builtin="serviceAreas" data={buildGraph(site, [crumbs([['Home', '/'], ['Service areas', '/service-areas']]), {
        '@type': 'CollectionPage', name: 'Service areas', url: `${siteUrl()}/service-areas`,
        mainEntity: { '@type': 'ItemList', itemListElement: pages.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/service-areas/${c.slug}`, name: c.title })) },
      }])} />
      <SystemSections layout={layoutOf('serviceAreas', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || 'Where we work'} intro={b.text || 'Pick a place to see the services we offer there and the sites we have built for businesses in that area.'} shape="pin" />,
        areas: () => (
          <>
          <section className="pb-20 pt-14 sm:pt-20">
            <div className="shell">
              {ordered.length
                ? <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">{ordered.map((a) => <AreaCard key={a.slug} area={a} pages={allOf(a)} children={kids(a.slug)} />)}</div>
                : <p className="rounded-2xl border border-dashed border-line p-12 text-center text-muted">Places are on the way.</p>}
            </div>
          </section>
          <div className="shell pb-14"><StoryRow title="Working with businesses anywhere" className="!border-t !pt-14"><div className="space-y-4 text-[1.1rem] leading-relaxed">
            <p>We are based in Bangladesh and build websites for clients around the world, working online from the first call to launch. Whatever your place or trade, you get a website designed around how your customers search: clear service pages, a fast mobile layout, easy ways to call or book, and the technical SEO set up before it goes live.</p>
            <p>Choose a place above to see the work and services for it, or start from the service you need below.</p>
          </div></StoryRow></div>
          <div className="pb-16"><RelatedServices title="Popular services" links={[...pages.slice(0, 6).map((p) => ({ href: `/service-areas/${p.slug}`, label: p.title })), ...services.slice(0, 8).map((s) => ({ href: `/services/${s.slug}`, label: s.name }))]} /></div>
          </>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Not seeing your place or niche?'} label={b.label || 'Tell us about your business'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} />,
      }} />
    </>
  );
}
