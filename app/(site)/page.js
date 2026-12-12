import Link from 'next/link';
import { getAllSettings, getProjects, getPosts, getCategories, getServicesWithPackages, getApps, getCaseStudies, getPageSeo, getSystemPage, getServicePages } from '@/lib/data';
import { fromPrice } from '@/components/site/ServiceView';
import SystemSections from '@/components/site/SystemSections';
import HeroN from '@/components/site/agency/HeroN';
import ServicesExplorer from '@/components/site/agency/ServicesExplorer';
import { layoutOf, partOn } from '@/lib/system-pages';
import { seoMeta } from '@/lib/seo';
import AppCard from '@/components/site/AppCard';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import { caseStudiesOn } from '@/lib/features';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHead from '@/components/site/SectionHead';
import Faq from '@/components/site/Faq';
import JsonLd from '@/components/site/JsonLd';
import { renderMarkdown } from '@/lib/markdown';
import { buildGraph, faqNode } from '@/lib/schema';
import { cn, fmtDate, money } from '@/lib/utils';

/* Home page SEO from Pages > Home (or the older Site and contact > Footer and SEO fields). */
export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata() {
  const own = await getPageSeo('home');
  return { ...seoMeta(own, { path: '/', ogKind: 'page' }) };
}

/* Two projects per row, one wide and one narrow, swapping sides. The picture shapes keep both the same height. */
const WIDE = { span: 'lg:col-span-7', aspect: 'aspect-[16/10]' };
const SLIM = { span: 'lg:col-span-5', aspect: 'aspect-[16/10] lg:aspect-[8/7]' };
const placed = (i) => ([0, 3].includes(i % 4) ? WIDE : SLIM);

/* The three ways to hire the agency, with the lowest price in each taken from the packages. */
function ways(services) {
  const all = services.flatMap((s) => s.packages.map((p) => ({ ...p, service: s.slug })));
  const low = (f) => all.filter(f).sort((a, b) => a.price - b.price)[0];
  const build = low((p) => p.billing === 'one-time' && /web-/.test(p.service));
  const grow = low((p) => p.billing === 'monthly' && p.service !== 'website-care');
  const care = low((p) => p.billing === 'monthly' && p.service === 'website-care');
  return [
    build && { title: 'One project', price: `From ${money(build.price, build.currency)}`, text: 'A new website, a store or a redesign. Fixed scope, a clear price and a date to finish.', points: ['Written quote before work starts', 'Paid in stages', 'Support window after launch'], href: '/pricing' },
    grow && { title: 'Monthly growth', price: `From ${money(grow.price, grow.currency)} a month`, text: 'SEO, ads, social or video, run every month by the same people.', points: ['A clear monthly plan', 'A report every month', 'Direct contact with the people doing it'], href: '/pricing#seo' },
    care && { title: 'Website care', price: `From ${money(care.price, care.currency)} a month`, text: 'We keep the site updated, backed up and quick, so you can forget about it.', points: ['Updates, backups and uptime checks', 'Security scans', 'Small changes on the Plus plan'], href: '/pricing#website-care' },
  ].filter(Boolean);
}

export default async function Home() {
  const [{ site, home }, featured, all, posts, cats, services, sp] = await Promise.all([
    getAllSettings(), getProjects({ featured: true }), getProjects({ limit: 8 }), getPosts({ kind: 'article', limit: 6 }),
    getCategories(), getServicesWithPackages(), getSystemPage('home'),
  ]);
  // Which sections show and in what order: Admin > Pages > Home (the old "Visible sections" switches are the starting point).
  const layout = layoutOf('home', sp, home);
  const on = (id) => partOn(layout, id);
  const apps = on('apps') ? await getApps({ featured: true }) : [];
  const svc = on('services') ? (await getServicePages()).filter((x) => x.showOnHome !== false).map((s) => ({ slug: s.slug, name: s.name, group: s.group, summary: s.summary, homePoints: s.homePoints, price: fromPrice(s.from) || 'Custom quote' })) : [];
  const cases = caseStudiesOn(site) && on('caseStudies') ? (await getCaseStudies({ featured: true })).slice(0, home.caseStudies?.count || 3) : [];
  const work = (featured.length ? featured : all).slice(0, home.work?.count || 6);
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  const about = renderMarkdown(home.about?.body).html;
  const plans = ways(services);

  return (
    <>
      <JsonLd builtin="home" data={buildGraph(site, [on('faq') && faqNode(home.faq?.items)])} />
      <SystemSections layout={layout} tops={['hero']} parts={{
        hero: () => (
          <section data-theme="dark" className="relative overflow-hidden bg-base text-body">
            <div className="shell grid items-center gap-x-10 gap-y-14 pb-16 pt-32 lg:min-h-[min(100svh,960px)] lg:grid-cols-[1.08fr_1fr] lg:pb-20">
              <div>
                <h1 className="h-display">{home.hero.headline}</h1>
                <p className="mt-8 max-w-[34rem] text-xl leading-relaxed">{home.hero.intro}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn bg-white px-7 py-4 text-[1.05rem] text-[#160A3E] hover:bg-[#E9E2FF]">{home.hero.primaryLabel}</Link>
                  <Link href="/portfolio" className="btn-ghost px-7 py-4 text-[1.05rem]">{home.hero.secondaryLabel}</Link>
                </div>
                {site.available && <p className="mt-8 flex items-center gap-2.5 text-muted"><span className="h-2.5 w-2.5 rounded-[2px] bg-good" />{site.availabilityText}. Replies {String(site.replyTime || '').toLowerCase()}.</p>}
              </div>
              <div className="mx-auto w-full max-w-[34rem] lg:max-w-none lg:pl-4"><HeroN projects={work} /></div>
            </div>
          </section>
        ),
        services: () => svc.length > 0 && (
          <section id="services" className="section">
            <div className="shell">
              <SectionHead title={home.services.heading} intro={home.services.intro} />
              <ServicesExplorer services={svc} />
            </div>
          </section>
        ),
        work: (b) => (
          <section id="work" className="section bg-raised/60">
            <div className="shell">
              <SectionHead title={home.work.heading} intro={home.work.intro}><Link href="/portfolio" className="btn-primary">See all projects</Link></SectionHead>
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
                {work.map((p, i) => <div key={p.slug} className={placed(i).span}><ProjectCard project={p} priority={i < 2} look={b.cardLook} aspect={placed(i).aspect} /></div>)}
              </div>
            </div>
          </section>
        ),
        about: () => (
          <section id="about" className="section">
            <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
              <div>
                <h2 className="h-section">{home.about.heading}</h2>
                <div className="mt-8 max-w-[42rem] space-y-5 text-[1.35rem] leading-relaxed text-body" dangerouslySetInnerHTML={{ __html: about }} />
                <Link href="/about" className="btn-ghost mt-9">How we work with clients</Link>
              </div>
              <dl className="grid content-start gap-y-7 border-l-[12px] border-signal/15 pl-8 sm:grid-cols-2 lg:grid-cols-1">
                {(home.stats || []).map((s) => <div key={s.label} className="flex flex-col-reverse justify-end"><dt className="text-[1.05rem] text-muted">{s.label}</dt><dd className="font-display text-[2.2rem] font-medium leading-tight tracking-tight text-ink">{s.value}</dd></div>)}
              </dl>
            </div>
          </section>
        ),
        process: () => (
          <section data-theme="dark" className="section bg-base text-body">
            <div className="shell">
              <SectionHead title={home.process.heading} />
              <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {(home.process.steps || []).map((x, i) => (
                  <li key={x.title}>
                    {/* One more pixel of the mark per step, until the piece is whole */}
                    <svg viewBox="0 0 68 68" className="mb-7 h-16 w-16" aria-hidden="true">{[[0, 36], [36, 36], [0, 0], [36, 0]].map(([px, py], k) => <rect key={k} x={px} y={py} width="32" height="32" rx="4" fill={k <= i ? ['#00CFFF', '#4B5BFF', '#8B45FF', '#E04BFF'][k] : 'rgb(var(--line))'} />)}</svg>
                    <h3 className="text-[1.6rem] font-medium">{i + 1}. {x.title}</h3>
                    <p className="mt-3 text-[1.05rem] leading-relaxed">{x.body}</p>
                    {x.time && <p className="mt-4 text-muted">{x.time}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ),
        pricing: () => plans.length > 0 && (
          <section id="pricing" className="section">
            <div className="shell">
              <SectionHead title="Three ways to work with us" intro={home.pricing.intro}><Link href="/pricing" className="btn-primary">See every package</Link></SectionHead>
              <div className="grid divide-y divide-line border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {plans.map((w) => (
                  <div key={w.title} className="flex flex-col py-9 lg:px-9 lg:first:pl-0 lg:last:pr-0">
                    <h3 className="text-[1.9rem] font-medium">{w.title}</h3>
                    <p className="mt-2 text-[1.15rem] font-medium text-signal">{w.price}</p>
                    <p className="mt-5 text-[1.05rem] leading-relaxed">{w.text}</p>
                    <ul className="mb-8 mt-6 space-y-2.5">{w.points.map((x) => <li key={x} className="flex gap-3"><span className="mt-[.55em] h-2 w-2 shrink-0 rounded-[2px] bg-signal" />{x}</li>)}</ul>
                    <Link href={w.href} className="btn-ghost mt-auto self-start">{w.title === 'One project' ? 'Project prices' : w.title === 'Website care' ? 'Care plans' : 'Monthly plans'}</Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ),
        caseStudies: () => cases.length > 0 && (
          <section id="case-studies" className="section bg-raised/60">
            <div className="shell">
              <SectionHead title={home.caseStudies?.heading} intro={home.caseStudies?.intro}><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead>
              <div className="space-y-6">{cases.map((c) => <CaseStudyCard key={c.slug} c={c} variant="feature" />)}</div>
            </div>
          </section>
        ),
        testimonials: () => (home.testimonials.items || []).length > 0 && (
          <section className="section">
            <div className="shell">
              <h2 className="h-section mb-14">{home.testimonials.heading}</h2>
              <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
                {home.testimonials.items.map((t, i) => (
                  <figure key={i} className="flex flex-col">
                    <blockquote className="font-display text-[1.55rem] font-normal leading-snug tracking-[-0.01em] text-ink sm:text-[1.8rem]">“{t.quote}”</blockquote>
                    <figcaption className="mt-7 text-[1.05rem]"><span className="font-semibold text-ink">{t.name}</span>{t.source && <span className="text-muted">, {t.source}</span>}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ),
        apps: () => apps.length > 0 && (
          <section id="apps" className="section">
            <div className="shell">
              <SectionHead title={home.apps?.heading} intro={home.apps?.intro}><Link href="/apps" className="btn-ghost">All products</Link></SectionHead>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{apps.map((a) => <AppCard key={a.slug} app={a} />)}</div>
            </div>
          </section>
        ),
        blog: () => posts.length > 0 && (
          <section id="blog" className="section border-t border-line">
            <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
              <div>
                <h2 className="h-section">{home.blog.heading}</h2>
                <p className="lede mt-5">{home.blog.intro}</p>
                <Link href="/blog" className="btn-ghost mt-8">All articles</Link>
              </div>
              <ul className="divide-y divide-line border-y border-line">
                {posts.slice(0, Math.max(4, home.blog.count || 3)).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_auto]">
                      <span className="font-display text-[1.45rem] font-medium leading-snug text-ink transition-colors group-hover:text-signal">{p.title}</span>
                      <span className="text-muted sm:pt-1.5 sm:text-right">{catMap[p.category]?.name}<span className="sm:hidden">, </span><span className="sm:block">{fmtDate(p.publishedAt, { month: 'short', day: 'numeric' })}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ),
        faq: () => (
          <section id="faq" className="section border-t border-line">
            <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
              <div><h2 className="h-section">{home.faq.heading}</h2><Link href="/contact" className="btn-ghost mt-8">Ask us something else</Link></div>
              <Faq items={home.faq.items} />
            </div>
          </section>
        ),
        cta: () => (
          <section id="contact" data-theme="dark" className="relative overflow-hidden bg-base text-body">
            <div className="shell relative grid items-center gap-12 py-24 sm:py-32 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className={cn('h-display max-w-[12ch]')}>{home.cta.heading}</h2>
                <p className="mt-7 max-w-xl text-xl leading-relaxed">{home.cta.body}</p>
              </div>
              <div className="flex flex-col gap-3 sm:max-w-sm lg:justify-self-end lg:self-end">
                <Link href="/contact" className="btn bg-white px-8 py-5 text-[1.1rem] text-[#160A3E] hover:bg-[#E9E2FF]">{home.hero.primaryLabel}</Link>
                {site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost px-8 py-5 text-[1.1rem]">Message us on WhatsApp</a>}
                {site.email && <a href={`mailto:${site.email}`} className="mt-2 text-center text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{site.email}</a>}
              </div>
            </div>
          </section>
        ),
      }} />
    </>
  );
}
