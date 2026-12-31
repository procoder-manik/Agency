import Link from '@/components/site/QuickLink';
import { seoMeta } from '@/lib/seo';
import { getServicePages, getSettings, getAllPages, getServicesWithPackages } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import Chapters from '@/components/site/agency/Chapters';
import NextChapter from '@/components/site/agency/NextChapter';
import { getProjects } from '@/lib/data';
import { headShots } from '@/lib/img';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import SectionHead from '@/components/site/SectionHead';
import PriceFinder from '@/components/site/agency/PriceFinder';
import { priceNeeds } from '@/lib/price-needs';
import { allSpecials } from '@/lib/related';

export const dynamic = 'force-static';
export const revalidate = 600;

export const metadata = seoMeta({}, {
  title: 'Web design, SEO and automation services',
  description: 'Custom, business and e-commerce websites, WordPress, website maintenance, SEO, AI automation and virtual assistant support. Clear packages and prices.',
  path: '/services', ogKind: 'page',
});

/* /services: every service in its step of the brand story, from the logo to the upkeep. */
export default async function ServicesPage() {
  const [site, services, pages, priced, projects] = await Promise.all([getSettings('site'), getServicePages(), getAllPages(), getServicesWithPackages(), getProjects()]);
  return (
    <>
      <JsonLd data={buildGraph(site, [
        crumbs([['Home', '/'], ['Services', '/services']]),
        { '@type': 'ItemList', name: 'Services', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/services/${s.slug}`, name: s.name })) },
      ])} />
      <PageHead title="Websites, search and automation from one team" intro="Pick one service or hand over the whole thing. Every service has clear packages, so you know the price before you call." shape="mark" shots={headShots(projects)}>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/pricing" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">See all prices</Link><Link href="/contact" className="btn-ghost">Ask a question</Link></div>
      </PageHead>
      <Chapters services={services} />
      <section className="section">
        <div className="shell"><SectionHead title="Not sure what it is called?" intro="Describe it your way and see what it costs." /><PriceFinder needs={priceNeeds(priced)} /></div>
      </section>
      <div className="pb-16"><RelatedServices title="Looking for one thing?" links={[...allSpecials(pages), { href: '/service-areas', label: 'Service areas' }, { href: '/portfolio#websites', label: 'Websites for local businesses' }, { href: '/apps', label: 'Our own apps' }]} /></div>
      <NextChapter from="/services" />
      <ClosingBand heading="Tell us the problem, not the service" text="We will tell you what it needs, what it costs and how long it takes." second={{ label: 'See our work', href: '/portfolio' }} />
    </>
  );
}
