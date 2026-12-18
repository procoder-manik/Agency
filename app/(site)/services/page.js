import Link from 'next/link';
import { seoMeta } from '@/lib/seo';
import { getServicePages, getSettings, getAllPages, getServicesWithPackages } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import { ServiceGroups } from '@/components/site/ServiceView';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import SectionHead from '@/components/site/SectionHead';
import PriceFinder from '@/components/site/agency/PriceFinder';
import { priceNeeds } from '@/lib/price-needs';

export const dynamic = 'force-static';
export const revalidate = 600;

export const metadata = seoMeta({}, {
  title: 'Web Design, SEO & Maintenance Services',
  description: 'Custom, business and e-commerce websites, WordPress, website maintenance, SEO, AI automation and virtual assistant support. Clear packages and prices.',
  path: '/services', ogKind: 'page',
});

/* /services: every service as a card, grouped. Each card opens its own page. */
export default async function ServicesPage() {
  const [site, services, pages, priced] = await Promise.all([getSettings('site'), getServicePages(), getAllPages(), getServicesWithPackages()]);
  // Your own pages written for one trade or topic (their address mentions website design or SEO).
  const niche = pages.filter((p) => !p.seoNoindex && /website|web-design|seo/.test(p.slug)).map((p) => ({ href: `/${p.slug}`, label: p.title }));
  return (
    <>
      <JsonLd data={buildGraph(site, [
        crumbs([['Home', '/'], ['Services', '/services']]),
        { '@type': 'ItemList', name: 'Services', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/services/${s.slug}`, name: s.name })) },
      ])} />
      <PageHead title="Websites, search and automation from one team" intro="Pick one service or hand over the whole thing. Every service has clear packages, so you know the price before you call.">
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/pricing" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">See all prices</Link><Link href="/contact" className="btn-ghost">Ask a question</Link></div>
      </PageHead>
      <section className="section border-t border-line pt-16">
        <div className="shell"><ServiceGroups services={services} /></div>
      </section>
      <section className="section bg-raised/60">
        <div className="shell"><SectionHead title="Not sure what it is called?" intro="Describe it your way and see what it costs." /><PriceFinder needs={priceNeeds(priced)} /></div>
      </section>
      <div className="py-16"><RelatedServices title="By industry and place" links={[...niche, { href: '/service-areas', label: 'Service areas' }, { href: '/portfolio#websites', label: 'Websites for local businesses' }]} /></div>
      <ClosingBand heading="Tell us the problem, not the service" text="We will tell you what it needs, what it costs and how long it takes." second={{ label: 'See our work', href: '/portfolio' }} />
    </>
  );
}
