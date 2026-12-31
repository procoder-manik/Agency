import Link from '@/components/site/QuickLink';
import { seoMeta } from '@/lib/seo';
import { ArrowUpRight } from 'lucide-react';
import { getServicesWithPackages, getAllSettings, getPageSeo, getSystemPage } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';

import Faq from '@/components/site/Faq';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs, catalogNode, faqNode } from '@/lib/schema';
import { PAYMENT_METHODS } from '@/lib/options';
import PageHead from '@/components/site/agency/PageHead';
import NextChapter from '@/components/site/agency/NextChapter';
import PriceChapters from '@/components/site/agency/PriceChapters';
import PriceFinder from '@/components/site/agency/PriceFinder';
import SectionHead from '@/components/site/SectionHead';
import { priceNeeds } from '@/lib/price-needs';

const INCLUDED = [
  ['A written quote first', 'You see the scope, the price and the date before any work starts.'],
  ['Payment in stages', 'You pay as parts of the work are finished, not all at once.'],
  ['A private link to watch', 'Follow the build while it happens and comment on it.'],
  ['Everything in your name', 'The site, the domain, the code and the accounts belong to you.'],
  ['Set up for search', 'Titles, speed and structure are done during the build.'],
  ['A reply in one working day', 'From the people who do the work.'],
];

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('pricing'), { title: 'Web design and SEO pricing', description: 'Web design, SEO, automation and maintenance packages with clear starting prices. Pay by bKash, Nagad, Rocket, card, bank, PayPal or Payoneer.', path: '/pricing' , ogKind: 'page' });
}

export default async function PricingPage() {
  const [services, { site, home, payments }, sp] = await Promise.all([getServicesWithPackages().then((l) => l.filter((s) => s.packages.length)), getAllSettings(), getSystemPage('pricing')]);
  if (!pageLive(sp)) notFound();
  const methods = PAYMENT_METHODS.filter((m) => payments[m.id]?.enabled);
  return (
    <>
      <JsonLd builtin="pricing" data={buildGraph(site, [crumbs([['Home', '/'], ['Pricing', '/pricing']]), catalogNode(services), faqNode(home.faq?.items)])} />
      <SystemSections layout={layoutOf('pricing', sp)} tops={['intro']} parts={{
        intro: (b) => (
          <PageHead title={b.heading || 'Packages and pricing'} intro={b.text || 'Every package with its starting price. You get a written quote before any work begins.'} shape="tag" aside={methods.length > 0 && (
            <div>
              <p>Pay with</p>
              <div className="mt-3 flex flex-wrap gap-2">{methods.map((m) => <span key={m.id} className="chip"><span className="h-2 w-2 rounded-[2px]" style={{ background: m.color }} />{m.name}</span>)}</div>
            </div>
          )} />
        ),
        finder: (b) => (
          <section className="section">
            <div className="shell"><SectionHead title={b.heading || 'Start with what you need'} intro={b.text || 'Pick the sentence that sounds like you.'} /><PriceFinder needs={priceNeeds(services)} /></div>
          </section>
        ),
        included: (b) => (
          <section data-theme="dark" className="section bg-base text-body">
            <div className="shell">
              <h2 className="h-section max-w-[14ch]">{b.heading || 'In every price, big or small'}</h2>
              {b.text && <p className="lede mt-5">{b.text}</p>}
              <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{INCLUDED.map(([t, d]) => <div key={t}><dt className="font-display text-[1.5rem] font-medium leading-tight text-ink">{t}</dt><dd className="mt-2.5 max-w-[34ch] text-[1.05rem] leading-relaxed">{d}</dd></div>)}</dl>
            </div>
          </section>
        ),
        packages: () => (
          <section className="section"><div className="shell">
            <h2 className="h-section max-w-[14ch]">Every price, in order</h2>
            <p className="lede mt-5">From the first logo to the monthly care. Open a service to see its packages.</p>
            <div className="mt-14 border-t border-line pt-[clamp(2.4rem,5vw,4.4rem)]"><PriceChapters services={services} /></div>
          </div></section>
        ),
        help: (b) => (<>
            <section className="section border-t border-line">
              <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr]">
                <div>
                  <h2 className="h-section max-w-[12ch]">{b.heading || 'Not sure which one fits?'}</h2>
                  <p className="lede mt-5">{b.text || 'Book a free 30-minute call. You get a scope and an exact number either way.'}</p>
                  <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Book a free call <ArrowUpRight size={16} /></a>
                  <Link href="/contact" className="btn-ghost ml-2 mt-8">Send a message</Link>
                </div>
                <Faq items={home.faq?.items} />
              </div>
            </section>
            <NextChapter from="/pricing" /></>
        ),
      }} />
    </>
  );
}
