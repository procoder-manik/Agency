import Link from 'next/link';
import { seoMeta } from '@/lib/seo';
import { getServicePages, getSettings, getAllPages } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import { ServiceGroups } from '@/components/site/ServiceView';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';

export const dynamic = 'force-static';
export const revalidate = 600;

export const metadata = seoMeta({}, {
  title: 'Web Design, SEO & Maintenance Services',
  description: 'Custom, business and e-commerce websites, WordPress, website maintenance, SEO, AI automation and virtual assistant support. Clear packages and prices.',
  path: '/services', ogKind: 'page',
});

/* /services: every service as a card, grouped. Each card opens its own page. */
export default async function ServicesPage() {
  const [site, services, pages] = await Promise.all([getSettings('site'), getServicePages(), getAllPages()]);
  // Your own pages written for one trade or topic (their address mentions website design or SEO).
  const niche = pages.filter((p) => !p.seoNoindex && /website|web-design|seo/.test(p.slug)).map((p) => ({ href: `/${p.slug}`, label: p.title }));
  return (
    <>
      <JsonLd data={buildGraph(site, [
        crumbs([['Home', '/'], ['Services', '/services']]),
        { '@type': 'ItemList', name: 'Services', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/services/${s.slug}`, name: s.name })) },
      ])} />
      <header data-theme="dark" className="bg-base pb-20 pt-36 text-body sm:pt-44">
        <div className="shell">
          <h1 className="h-display max-w-[15ch]">Websites, search and automation from one team</h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed">Pick one service or hand over the whole thing. Every service has clear packages, so you know the price before you call.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/pricing" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">See all prices</Link><Link href="/contact" className="btn-ghost">Ask a question</Link></div>
        </div>
      </header>
      <section className="section border-t border-line pt-16">
        <div className="shell"><ServiceGroups services={services} /></div>
      </section>
      <div className="pb-16"><RelatedServices title="By industry and place" links={[...niche, { href: '/service-areas', label: 'Service areas' }, { href: '/portfolio#websites', label: 'Websites for local businesses' }]} /></div>
    </>
  );
}
