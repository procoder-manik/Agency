import Link from '@/components/site/QuickLink';
import { getApps, getSettings, getPageSeo, getSystemPage, getService } from '@/lib/data';
import { PackageGrid } from '@/components/site/PricingTabs';
import SectionHead from '@/components/site/SectionHead';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';

import { seoMeta } from '@/lib/seo';
import AppCard from '@/components/site/AppCard';
import AppsGrid from '@/components/site/AppsGrid';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('apps'), { title: 'Web apps and SaaS products we build', description: 'The apps and SaaS tools our own team designs, builds and runs, and what it costs to have one built for your business.', path: '/apps' , ogKind: 'page' });
}

export default async function AppsPage() {
  const [apps, site, home, sp, build] = await Promise.all([getApps(), getSettings('site'), getSettings('home'), getSystemPage('apps'), getService('custom-software-development')]);
  if (!pageLive(sp)) notFound();
  return (
    <>
      <JsonLd builtin="apps" data={buildGraph(site, [crumbs([['Home', '/'], ['Products', '/apps']]), ...apps.map((a) => ({ '@type': 'SoftwareApplication', name: a.name, description: a.tagline, url: a.landing ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/${a.landing}` : a.url || undefined, applicationCategory: a.category || 'BusinessApplication', operatingSystem: 'Web', author: { '@id': `${process.env.NEXT_PUBLIC_SITE_URL || ''}/#person` } }))])} />
      <SystemSections layout={layoutOf('apps', sp)} tops={['intro']} parts={{
        intro: (b) => <PageHead title={b.heading || home.apps?.heading || 'Products'} intro={b.text || home.apps?.intro} shape="phone" />,
        list: () => (<>
          <section className="pb-28 pt-14 sm:pt-20"><div className="shell">
            {apps.length ? <AppsGrid apps={apps.map(({ slug, category }) => ({ slug, category }))} cards={apps.map((a) => <AppCard key={a.slug} app={a} />)} />
              : <p className="max-w-3xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-tight text-ink">Our first products are still in the workshop. The same team builds software for clients today.</p>}
          </div></section>
          {build?.packages?.length > 0 && (
            <section className="section bg-raised/60"><div className="shell">
              <SectionHead title="Software built for your business" intro={build.summary}><Link href="/services/custom-software-development" className="btn-ghost">How it works</Link></SectionHead>
              <PackageGrid packages={build.packages} />
            </div></section>
          )}</>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Have a product in mind? We build those too'} label={b.label || 'Tell us the idea'} href={b.href || '/contact'} second={{ label: 'See the prices', href: '/pricing' }} />,
      }} />
    </>
  );
}
