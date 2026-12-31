import { getKnowledge, getSettings, getPageSeo, getSystemPage } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';

import { seoMeta } from '@/lib/seo';
import { buildGraph, crumbs, faqNode } from '@/lib/schema';
import { slugify } from '@/lib/utils';
import JsonLd from '@/components/site/JsonLd';
import FaqExplorer from '@/components/site/FaqExplorer';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  return seoMeta(await getPageSeo('faq'), { title: 'Frequently asked questions', description: 'Short answers about web design, SEO, automation and maintenance: what it costs, how long it takes, how you pay and what you own.', path: '/faq' , ogKind: 'page' });
}

/* Every answer you teach the chatbot in Admin > AI IQ (with "Show on the FAQ page" on) appears here, grouped by service. */
export default async function FaqPage() {
  const [all, site, sp] = await Promise.all([getKnowledge(), getSettings('site'), getSystemPage('faq')]);
  if (!pageLive(sp)) notFound();
  const items = all.filter((x) => x.showOnFaq !== false);
  const groups = []; const idx = {};
  items.forEach((x, n) => { const name = x.category || 'General'; if (!(name in idx)) { idx[name] = groups.length; groups.push({ name, slug: slugify(name), items: [] }); } groups[idx[name]].items.push({ id: x._id || n, question: x.question, answer: x.answer }); });
  return (
    <>
      <JsonLd builtin="faq" data={buildGraph(site, [crumbs([['Home', '/'], ['FAQ', '/faq']]), faqNode(items.slice(0, 60).map((x) => ({ q: x.question, a: x.answer })))])} />
      <SystemSections layout={layoutOf('faq', sp)} tops={['main']} parts={{
        main: (b) => (
          <>
            <PageHead title={b.heading || 'Frequently asked questions'} intro={b.text || 'Straight answers about every service, from price and timelines to payment and support. Cannot find yours? Ask the chat or send a message.'} shape="question" />
            <section className="pb-24 pt-14"><div className="shell max-w-4xl"><FaqExplorer groups={groups} /></div></section>
          </>
        ),
        cta: (b) => <ClosingBand heading={b.heading || 'Still have a question?'} text="We reply within one working day." label={b.label || 'Ask us'} href={b.href || '/contact'} second={{ label: 'Help center', href: '/help' }} />,
      }} />
    </>
  );
}
