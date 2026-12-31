import { Mail, Phone, MessageCircle, Clock3, MapPin } from 'lucide-react';
import { seoMeta } from '@/lib/seo';
import { getAllSettings, getServicesWithPackages, getPageSeo, getSystemPage } from '@/lib/data';
import { notFound } from 'next/navigation';
import SystemSections from '@/components/site/SystemSections';
import { layoutOf, pageLive } from '@/lib/system-pages';

import ContactTabs from '@/components/site/ContactTabs';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';
import { siteUrl } from '@/lib/utils';
import PageHead from '@/components/site/agency/PageHead';

export async function generateMetadata() {
  return seoMeta(await getPageSeo('contact'), { title: 'Contact us and book a free call', description: 'Tell us about your website, SEO or automation project. Book a free call or send a message. We reply within one working day.', path: '/contact' , ogKind: 'page' });
}

export default async function ContactPage(props) {
  const searchParams = await props.searchParams;
  const [{ site }, services, sp] = await Promise.all([getAllSettings(), getServicesWithPackages(), getSystemPage('contact')]);
  if (!pageLive(sp)) notFound();
  const list = services.flatMap((s) => [s.name]);
  const ways = [
    [Mail, 'Email', site.email, `mailto:${site.email}`], [Phone, 'Phone', site.phone, `tel:${site.phoneTel}`],
    [MessageCircle, 'WhatsApp', 'Message us on WhatsApp', site.whatsapp],
  ].filter(([, , v, h]) => v && h);
  return (
    <>
      <JsonLd builtin="contact" data={buildGraph(site, [crumbs([['Home', '/'], ['Contact', '/contact']]), { '@type': 'ContactPage', url: `${siteUrl()}/contact`, about: { '@id': `${siteUrl()}/#business` } }])} />
      <SystemSections layout={layoutOf('contact', sp)} tops={['main']} parts={{
        main: (b) => (
            <><PageHead title={b.heading || "Let's talk about your website"} intro={b.text || 'Pick a time for a free call, or send us a message.'} shape="chat" />
            <section className="pb-24">
              <div className="shell">
                <div className="mt-14">
                  <ContactTabs calendly={site.calendly || ''} services={list} defaultService={searchParams?.service || ''} />
                  <h2 className="h-part mt-20">Or straight to us</h2>
                  <ul className="mt-8 grid gap-x-8 md:grid-cols-3">
                    {ways.map(([I, k, v, h]) => (
                      <li key={k}>
                        <a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex h-full items-center gap-4 border-t border-line py-5">
                          <span className="px-go"><I size={18} /></span>
                          <span className="min-w-0"><span className="block text-muted">{k}</span><span className="block break-words text-[1.1rem] font-medium text-ink">{v}</span></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-5 text-muted">
                    <span className="inline-flex items-center gap-2"><Clock3 size={15} />Replies {site.replyTime.toLowerCase()}</span>
                    <span className="inline-flex items-center gap-2"><MapPin size={15} />{site.location}</span>
                  </div>
                </div>
              </div>
            </section></>
        ),
      }} />
    </>
  );
}
