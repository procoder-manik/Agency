import { Mail, Phone, MessageCircle } from 'lucide-react';
import { seoMeta } from '@/lib/seo';
import { getAllSettings, getServicesWithPackages, getPageSeo, getSystemPage, getProjects } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';

import ContactTabs from '@/components/site/ContactTabs';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs, faqNode } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';
import CubeBox from '@/components/site/agency/CubeBox';
import PixelEdge from '@/components/site/agency/PixelEdge';
import { Points } from '@/components/site/agency/Story';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHead from '@/components/site/SectionHead';
import Faq from '@/components/site/Faq';
import Link from '@/components/site/QuickLink';

const NEXT = [
  { title: 'We read it the same day', body: 'A person reads it, not a filter. You get a short mail that it arrived.' },
  { title: 'You get a real answer', body: 'Within one working day: what we think, what it could cost, and one or two questions back.' },
  { title: 'We talk, if you like', body: 'Thirty minutes by video or phone. We look at your site together and you share as much as you want.' },
  { title: 'You get it in writing', body: 'A scope, one price and one date. Sign it, change it or leave it. No pressure either way.' },
];
const READY = [
  ['What you sell and to whom', 'One sentence is enough.'], ['The address of your site', 'Or two sites of others that you like.'],
  ['What should happen more often', 'Calls, bookings, orders or fewer emails.'], ['A rough budget and date', 'So we suggest something that fits.'],
];
const ASKED = [
  { q: 'Is the first call really free?', a: 'Yes. It takes about 30 minutes and you leave with a clear idea of what to do next, also when the answer is that you do not need us.' },
  { q: 'I am not sure what I need. Can I still write?', a: 'Please do. Most people write "my website does nothing for me" and we work it out from there.' },
  { q: 'Do you work with businesses in my country?', a: 'Yes. Our clients are in the United States, Canada, the United Kingdom and beyond, and everything runs by call, mail and WhatsApp in English or Bangla.' },
  { q: 'Can you sign an NDA first?', a: 'Of course. Send yours or ask for a simple one from us, and we sign it before you share anything.' },
  { q: 'I am already a client. Where do I get help?', a: 'Reply to any mail from us or write on WhatsApp. If your site is down, write "urgent" and we look at it first.' },
];

export async function generateMetadata() {
  return seoMeta(await getPageSeo('contact'), { title: 'Contact us and book a free call', description: 'Tell us about your website, SEO, ads or AI project. Book a free 30-minute call, write on WhatsApp or send a message. We reply within one working day.', path: '/contact' , ogKind: 'page' });
}

export default async function ContactPage(props) {
  const searchParams = await props.searchParams;
  const [{ site }, services, sp, projects] = await Promise.all([getAllSettings(), getServicesWithPackages(), getSystemPage('contact'), getProjects({ featured: true })]);
  if (!pageLive(sp)) notFound();
  const list = services.flatMap((s) => [s.name]);
  const ways = [
    [Phone, 'Call', site.phone, `tel:${site.phoneTel}`, 'For the quick question'], [MessageCircle, 'WhatsApp', 'Send a WhatsApp message', site.whatsapp, 'Photos and voice notes are welcome'],
    [Mail, 'Email', site.email, `mailto:${site.email}`, 'For files and long stories'],
  ].filter(([, , v, h]) => v && h);
  const started = projects.filter((x) => x.scrollImage).slice(0, 3);
  return (
    <>
      <JsonLd builtin="contact" data={buildGraph(site, [crumbs([['Home', '/'], ['Contact', '/contact']]), faqNode(ASKED), { '@type': 'ContactPage', url: `${siteUrl()}/contact`, about: { '@id': `${siteUrl()}/#business` } }])} />
      <SystemSections layout={layoutOf('contact', sp)} tops={['main']} parts={{
        main: (b) => (
          <>
            <PageHead title={b.heading || 'Say hello to a real person'} intro={b.text || `Pick a time, write to us or just call. ${site.replyTime ? `You hear back ${site.replyTime.toLowerCase()}.` : ''}`} shape="envelope">
              <ul className="ways">
                {ways.map(([I, k, v, h, note]) => (
                  <li key={k}><a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"><I size={22} aria-hidden="true" /><span><b>{v}</b><small>{note}</small></span></a></li>
                ))}
              </ul>
            </PageHead>
            <section id="write" className="section scroll-mt-16"><div className="shell"><h2 className="sr-only">Book a call or send a message</h2><ContactTabs calendly={site.calendly || ''} services={list} defaultService={searchParams?.service || ''} /></div></section>
          </>
        ),
        next: (b) => (
          <section className="section relative bg-raised/60">
            <PixelEdge />
            <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1.35fr_1fr]">
              <div><h2 className="h-section max-w-[14ch]">{b.heading || 'After you press send'}</h2>{b.text && <p className="lede mt-5">{b.text}</p>}<div className="mt-10"><Points steps items={NEXT} /></div></div>
              <div className="ready"><h3>Handy to have with you</h3><ul>{READY.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul><p>None of it is a must. An empty page is a fine place to start.</p></div>
            </div>
          </section>
        ),
        where: (b) => (
          <section data-theme="dark" className="relative overflow-hidden bg-base text-body">
            <PixelEdge />
            <div className="shell grid items-center gap-x-16 gap-y-10 py-20 sm:py-28 lg:grid-cols-2">
              <CubeBox shape="globe" className="where-cube" />
              <div>
                <h2 className="h-section max-w-[13ch]">{b.heading || 'Your town is close enough'}</h2>
                <p className="mt-6 max-w-xl text-xl leading-relaxed">{b.text || 'We work remotely, with clients from Vancouver to Florida and across the ocean. We plan calls in your working hours, so you do not have to count time zones.'}</p>
                <dl className="where-facts"><div><dt>Based in</dt><dd>{site.location}</dd></div><div><dt>Languages</dt><dd>English and Bangla</dd></div><div><dt>Replies</dt><dd>{site.replyTime}</dd></div></dl>
                <Link href="/service-areas" className="btn-ghost mt-9">Places we work in</Link>
              </div>
            </div>
          </section>
        ),
        started: (b) => started.length > 2 && (
          <section className="section"><div className="shell">
            <SectionHead title={b.heading || 'These began with a message too'} intro={b.text}><Link href="/portfolio" className="btn-ghost">All projects</Link></SectionHead>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{started.map((x) => <ProjectCard key={x.slug} project={x} />)}</div>
          </div></section>
        ),
        faq: (b) => (
          <section className="section border-t border-line"><div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]"><h2 className="h-section max-w-[12ch]">{b.heading || 'Before you write'}</h2><Faq items={ASKED} /></div></section>
        ),
      }} />
    </>
  );
}
