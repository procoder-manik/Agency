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
import PriceBoard from '@/components/site/agency/PriceBoard';
import PlanBuilder from '@/components/site/agency/PlanBuilder';
import PixelEdge from '@/components/site/agency/PixelEdge';
import SectionHead from '@/components/site/SectionHead';
import { boardGroups, planGroups } from '@/lib/price-needs';
import { chaptersOf } from '@/lib/brand-story';
import { fromPrice } from '@/lib/from-price';

/* Four kinds of website and what makes each one cost more: [name, package, pages, design, words, for whom]. */
const SITES = [
  ['One page', 'business-website-design-one-page-website', '1', 'A layout of ours in your colours', 'You write, we tidy', 'A new trade, one service'],
  ['Local business', 'business-website-design-small-business-site', '4 to 7', 'A layout of ours, fitted to you', 'We draft from a call', 'Most small businesses'],
  ['Many services and towns', 'business-website-design-business-website-pro', 'Up to 15', 'Designed around your services', 'We draft, you check', 'Firms that cover a region'],
  ['From a blank page', 'custom-build', 'As many as it takes', 'Drawn for you alone', 'Written with you', 'Brands and special functions'],
];
const NOT_OURS = [
  ['Domain and hosting', 'Usually $5 to $25 a month together. In your name, on your card.'],
  ['Ad budget', 'Goes from you to Google, Meta or TikTok. We never touch it and take no share.'],
  ['AI and phone minutes', 'A few dollars for a chatbot, more for calls. You set the limit.'],
  ['Paid plugins and photos', 'Only when they earn their place. You see the price first.'],
];
const ASKED = [
  ['Is the price I see the price I pay?', 'For a package with one price, yes. "From" means the size decides. In both cases you get a written quote with the final number before any work starts, and it does not grow on the way unless you ask for more.'],
  ['When do I pay?', 'Websites and software are paid in stages, usually a deposit, a part in the middle and the rest at launch. Monthly services are paid at the start of each month.'],
  ['Can I stop a monthly service?', 'Yes, at the end of any month. Search work needs three to six months to show its worth, so we ask you to plan for that, but nothing holds you to it.'],
  ['Why are you cheaper than an agency in my city?', 'We are a small remote team without an office tower or a sales department. You talk to the people who do the work, and that saves both of us money.'],
  ['What happens if I do not like the design?', 'You see a sketch before we build and there are rounds of changes in every package. We go on when you say yes, not before.'],
];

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
  return seoMeta(await getPageSeo('pricing'), { title: 'Website, SEO, ads and AI pricing', description: 'Every price in the open: websites from $199, local SEO, Google Ads, chatbots and AI, and monthly care. Compare packages or put your own plan together.', path: '/pricing' , ogKind: 'page' });
}

export default async function PricingPage() {
  const [services, { site, home, payments }, sp] = await Promise.all([getServicesWithPackages().then((l) => l.filter((s) => s.packages.length)), getAllSettings(), getSystemPage('pricing')]);
  if (!pageLive(sp)) notFound();
  const chapters = chaptersOf(services); const all = services.flatMap((s) => s.packages); const total = all.length;
  const sites = SITES.map(([n, slug, ...rest]) => [n, all.find((p) => p.slug === slug), ...rest]).filter((x) => x[1]);
  const asked = [...ASKED.map(([q, a]) => ({ q, a })), ...(home.faq?.items || []).filter((f) => f.q && f.a)].slice(0, 9);
  const methods = PAYMENT_METHODS.filter((m) => payments[m.id]?.enabled);
  return (
    <>
      <JsonLd builtin="pricing" data={buildGraph(site, [crumbs([['Home', '/'], ['Pricing', '/pricing']]), catalogNode(services), faqNode(asked)])} />
      <SystemSections layout={layoutOf('pricing', sp)} tops={['intro']} parts={{
        intro: (b) => (
          <PageHead title={b.heading || 'What it costs, in the open'} intro={b.text || `${total} packages for ${services.length} services, each with its price. You get a written quote before any work begins.`} shape="tag">
            <div className="mt-9 flex flex-wrap gap-3"><a href="#start" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">See the packages</a><a href="#plan" className="btn-ghost">Build your own plan</a></div>
          </PageHead>
        ),
        finder: (b) => (
          <section id="start" className="section scroll-mt-16">
            <div className="shell"><SectionHead title={b.heading || 'Pick a service, see the price'} intro={b.text || 'Every package, side by side. Pick a group, then a service.'} /><PriceBoard groups={boardGroups(services, chapters)} /></div>
          </section>
        ),
        compare: (b) => (
          <section className="section relative bg-raised/60">
            <PixelEdge />
            <div className="shell">
              <SectionHead title={b.heading || 'Why one site costs $199 and another $6,000'} intro={b.text || 'Same team, same care. What changes is how much of it has never been made before.'} />
              <div className="price-table" tabIndex={0} role="region" aria-label="Four kinds of website compared">
                <table>
                  <thead><tr><td />{sites.map(([n, p]) => <th key={n} scope="col">{n}<span>{fromPrice(p)}</span></th>)}</tr></thead>
                  <tbody>{['Pages', 'Design', 'Words', 'Good for'].map((k, r) => <tr key={k}><th scope="row">{k}</th>{sites.map((x) => <td key={x[0]}>{x[r + 2]}</td>)}</tr>)}
                    <tr><th scope="row">Ready in</th>{sites.map(([n, p]) => <td key={n}>{p.deliveryDays ? `About ${p.deliveryDays} days` : 'Six to ten weeks'}</td>)}</tr>
                    <tr><th scope="row">Phone layout, speed, search setup</th>{sites.map(([n]) => <td key={n}>Always</td>)}</tr></tbody>
                </table>
              </div>
              <h3 className="h-part mt-20">Costs that are not ours</h3>
              <p className="lede mt-4">We name them now, so they do not surprise you later.</p>
              <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{NOT_OURS.map(([t, d]) => <div key={t} className="line-card !pt-5"><dt className="font-display text-[1.3rem] font-medium leading-tight text-ink">{t}</dt><dd className="mt-2 text-[1.03rem]">{d}</dd></div>)}</dl>
            </div>
          </section>
        ),
        builder: (b) => (
          <section id="plan" data-theme="dark" className="section relative scroll-mt-16 bg-base text-body">
            <PixelEdge />
            <div className="shell"><SectionHead title={b.heading || 'Put your own plan together'} intro={b.text || 'Tick what you need and watch the bill. We started it for you.'} /><PlanBuilder groups={planGroups(services)} start={['business-website-design-small-business-site', 'gbp-setup', 'maintenance-basic-maintenance']} /></div>
          </section>
        ),
        included: (b) => (
          <section className="section">
            <div className="shell">
              <h2 className="h-section max-w-[14ch]">{b.heading || 'In every price, big or small'}</h2>
              {b.text && <p className="lede mt-5">{b.text}</p>}
              <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{INCLUDED.map(([t, d]) => <div key={t}><dt className="font-display text-[1.5rem] font-medium leading-tight text-ink">{t}</dt><dd className="mt-2.5 max-w-[34ch] text-[1.05rem] leading-relaxed">{d}</dd></div>)}</dl>
            </div>
          </section>
        ),
        packages: () => (
          <section id="all" className="section scroll-mt-16"><div className="shell">
            <h2 className="h-section max-w-[14ch]">The whole price list</h2>
            <p className="lede mt-5">From the first logo to the monthly care. Open a service to see everything in it.</p>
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
                  {methods.length > 0 && <div className="mt-12"><p className="font-medium text-ink">Pay with</p><div className="mt-3 flex flex-wrap gap-2">{methods.map((m) => <span key={m.id} className="chip"><span className="h-2 w-2 rounded-[2px]" style={{ background: m.color }} />{m.name}</span>)}</div></div>}
                </div>
                <Faq items={asked} />
              </div>
            </section>
            <NextChapter from="/pricing" /></>
        ),
      }} />
    </>
  );
}
