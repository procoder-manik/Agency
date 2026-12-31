import { seoMeta } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getAreas, getServiceAreas, getSettings, getPageSeo, getSystemPage, getServicePages, getProjects } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';
import PlacesMap from '@/components/site/agency/PlacesMap';
import PixelEdge from '@/components/site/agency/PixelEdge';
import SectionHead from '@/components/site/SectionHead';
import Icon from '@/components/site/Icon';
import Link from '@/components/site/QuickLink';
import { spot } from '@/lib/mega';
import { projectsIn } from '@/lib/related';
import { sectorOf, sectorName } from '@/lib/sectors';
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
  const [site, areas, pages, sp, services, projects] = await Promise.all([getSettings('site'), getAreas(), getServiceAreas(), getSystemPage('serviceAreas'), getServicePages(), getProjects()]);
  if (!pageLive(sp)) notFound();
  const bySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
  const top = areas.filter((a) => !a.parent || !bySlug[a.parent]);
  const kids = (slug) => areas.filter((a) => a.parent === slug);
  const pagesOf = (slug) => pages.filter((p) => p.area === slug);
  const clients = Object.fromEntries(areas.map((a) => [a.slug, projectsIn(a.name, projects).length]));
  const lands = [...top].sort((a, b) => kids(b.slug).length - kids(a.slug).length || pagesOf(b.slug).length - pagesOf(a.slug).length);
  const mapped = areas.map((a) => ({ slug: a.slug, name: a.name, line: a.summary, clients: clients[a.slug], at: spot(a.slug), far: !['united-states', 'canada'].includes(a.slug) && !['united-states', 'canada'].includes(a.parent) }));
  const pins = mapped.filter((a) => a.at).map(({ at, far, ...a }) => ({ ...a, x: at[0], y: at[1] })); const away = mapped.filter((a) => !a.at && a.far).map(({ at, far, ...a }) => a);
  const trades = Object.entries(pages.reduce((o, p) => { const k = sectorOf(p.niche); (o[k] = o[k] || []).push(p); return o; }, {})).sort((a, b) => (a[0] === 'other') - (b[0] === 'other') || b[1].length - a[1].length);
  return (
    <>
      <JsonLd builtin="serviceAreas" data={buildGraph(site, [crumbs([['Home', '/'], ['Service areas', '/service-areas']]), {
        '@type': 'CollectionPage', name: 'Service areas', url: `${siteUrl()}/service-areas`,
        mainEntity: { '@type': 'ItemList', itemListElement: pages.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${siteUrl()}/service-areas/${c.slug}`, name: c.title })) },
      }])} />
      <SystemSections layout={layoutOf('serviceAreas', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || 'Your street, your trade'} intro={b.text || `${areas.length} places and ${pages.length} pages for one trade in one town. Each stands on sites we have really built.`} shape="globe" />,
        areas: () => (
          <>
          {pins.length > 4 && <section data-theme="dark" className="overflow-x-clip bg-base pb-20 text-body sm:pb-24"><div className="shell"><h2 className="sr-only">The places on a map</h2><PlacesMap pins={pins} away={away} /></div></section>}
          <section className="section relative"><PixelEdge />
            <div className="shell">
              <SectionHead title="Find your place" intro="Every country and city has its own page with prices, services and local work." />
              {!lands.length && <p className="rounded-2xl border border-dashed border-line p-12 text-center text-muted">Places are on the way.</p>}
              <div className="lands">
                {lands.map((a) => (
                  <section key={a.slug} aria-labelledby={`land-${a.slug}`}>
                    <div className="land-head"><h3 id={`land-${a.slug}`}><Link href={`/service-areas/${a.slug}`}>{a.name}</Link></h3><p>{a.summary}</p></div>
                    <ul className="towns">
                      {[...(kids(a.slug).length ? kids(a.slug) : [a])].map((c) => (
                        <li key={c.slug}>
                          <Link href={`/service-areas/${c.slug}`} className="town"><b>{c.name}</b><span>{clients[c.slug] ? `${clients[c.slug]} client ${clients[c.slug] === 1 ? 'site' : 'sites'}` : 'Online, from the first call'}</span></Link>
                          {pagesOf(c.slug).length > 0 && <ul>{pagesOf(c.slug).slice(0, 5).map((p) => <li key={p.slug}><Link href={`/service-areas/${p.slug}`}>{p.niche || p.title}</Link></li>)}</ul>}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </section>
          {trades.length > 0 && <section className="section relative bg-raised/60"><PixelEdge />
            <div className="shell">
              <SectionHead title="Or start from your trade" intro="A dentist and a plumber need different first pages. These were written for one trade each." />
              <div className="trades">{trades.map(([k, l]) => <div key={k}><h3><Icon name={{ trades: 'Hammer', health: 'Heart', beauty: 'Sparkles', shops: 'ShoppingBag', money: 'Briefcase', moving: 'Truck', tech: 'Code2' }[k] || 'Star'} size={22} aria-hidden="true" />{sectorName(k)}</h3><ul>{l.map((p) => <li key={p.slug}><Link href={`/service-areas/${p.slug}`}>{p.title}</Link></li>)}</ul></div>)}</div>
            </div>
          </section>}
          <div className="shell pb-14 pt-16"><StoryRow title="Working with businesses anywhere"><div className="space-y-4 text-[1.1rem] leading-relaxed">
            <p>We work online from the first call to launch, with clients on four continents. Whatever your place or trade, you get a website designed around how your customers search: clear service pages, a fast mobile layout, easy ways to call or book, and the technical SEO set up before it goes live.</p>
            <p>Choose a place above to see the work and services for it, or start from the service you need below.</p>
          </div></StoryRow></div>
          <div className="pb-16"><RelatedServices title="Popular services" links={[...services.slice(0, 10).map((s) => ({ href: `/services/${s.slug}`, label: s.name }))]} /></div>
          </>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Not seeing your place or niche?'} label={b.label || 'Tell us about your business'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} />,
      }} />
    </>
  );
}
