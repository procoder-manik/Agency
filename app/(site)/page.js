import './home.css';
import Link from '@/components/site/QuickLink';
import { getAllSettings, getProjects, getPosts, getCategories, getServicesWithPackages, getApps, getCaseStudies, getPageSeo, getSystemPage, getServicePages } from '@/lib/data';
import { fromPrice } from '@/lib/from-price';
import SystemSections from '@/components/site/SystemSections';
import HeroN from '@/components/site/agency/HeroN';
import BrandStory from '@/components/site/agency/BrandStory';
import BrandPlan from '@/components/site/agency/BrandPlan';
import PixelEdge from '@/components/site/agency/PixelEdge';
import HomeMotion from '@/components/site/agency/HomeMotion';
import ServicesExplorer from '@/components/site/agency/ServicesExplorer';
import PixelField from '@/components/site/agency/PixelField';
import WorkWall from '@/components/site/agency/WorkWall';
import Journey from '@/components/site/agency/Journey';
import BuildScene from '@/components/site/agency/BuildScene';
import PriceFinder from '@/components/site/agency/PriceFinder';
import ClosingBand from '@/components/site/agency/ClosingBand';
import ConceptGallery from '@/components/site/agency/ConceptGallery';
import ClientMap from '@/components/site/agency/ClientMap';
import StyleStudio from '@/components/site/agency/StyleStudio';
import MissedCalls from '@/components/site/agency/MissedCalls';
import { project, onMap } from '@/lib/client-map';
import { findPlace, readPoint } from '@/lib/places';
import { cropped } from '@/lib/img';
import { only } from '@/lib/utils';
import PostCard from '@/components/site/PostCard';
import { priceNeeds } from '@/lib/price-needs';
import { layoutOf, partOn, partDef } from '@/lib/system-pages';
import { seoMeta } from '@/lib/seo';
import AppCard from '@/components/site/AppCard';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import { caseStudiesOn } from '@/lib/features';
import ProjectCard from '@/components/site/ProjectCard';
import SectionHead from '@/components/site/SectionHead';
import Faq from '@/components/site/Faq';
import JsonLd from '@/components/site/JsonLd';
import { renderMarkdown } from '@/lib/markdown';
import { buildGraph, faqNode, serviceListNode } from '@/lib/schema';
import { STORY } from '@/lib/brand-story';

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
/* Projects with a city: pins on the map, and the ones outside North America as a list. */
function mapOf(projects) {
  const pins = []; const away = [];
  for (const p of projects) {
    if (!p.location) continue;
    const at = readPoint(p.mapPoint) || findPlace(p.location); const xy = at && project(...at);
    const one = { slug: p.slug, title: p.title, city: p.location };
    if (xy && onMap(xy)) pins.push({ ...one, x: Math.round(xy[0]), y: Math.round(xy[1]), img: /^(https:\/\/res\.cloudinary|\/work-shots\/)/.test(p.scrollImage || '') ? cropped(p.scrollImage, 448, 280) : '' });
    else away.push(one);
  }
  // Clients in one city stand next to each other instead of on top of each other.
  const steps = []; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) steps.push([a * 16, b * 16]);
  steps.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  pins.forEach((p, i) => { const free = steps.find(([a, b]) => !pins.slice(0, i).some((q) => Math.abs(q.x - p.x - a) < 15.5 && Math.abs(q.y - p.y - b) < 15.5)); if (free) { p.x += free[0]; p.y += free[1]; } });
  return { pins, away };
}
/* Heading and intro of a section: what is typed in Pages > Home, or the built-in text. */
const Head = ({ b }) => { const d = partDef('home', b.part).fields; return <SectionHead title={b.heading || d[0].placeholder} intro={b.text || d[1].placeholder} />; };
const placed = (i) => ([0, 3].includes(i % 4) ? WIDE : SLIM);

/* Runs before the page is drawn. Only a new visit from the top may lay out the lower sections later; going back, a reload or a link to a section needs their true heights. */
const FRESH = "try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='navigate'&&!location.hash)document.documentElement.dataset.fresh=''}catch(e){}";

export default async function Home() {
  const [{ site, home }, featured, all, posts, cats, services, sp, menu] = await Promise.all([
    getAllSettings(), getProjects({ featured: true }), getProjects(), getPosts({ kind: 'article', limit: 6 }),
    getCategories(), getServicesWithPackages(), getSystemPage('home'), getServicePages(),
  ]);
  // Which sections show and in what order: Admin > Pages > Home (the old "Visible sections" switches are the starting point).
  const layout = layoutOf('home', sp, home);
  const on = (id) => partOn(layout, id);
  const apps = on('apps') ? await getApps({ featured: true }) : [];
  const svc = on('services') ? menu.filter((x) => x.showOnHome !== false).map((s) => ({ slug: s.slug, name: s.name, group: s.group, summary: s.summary, homePoints: s.homePoints, price: fromPrice(s.from) || 'Custom quote' })) : [];
  const cases = caseStudiesOn(site) && on('caseStudies') ? (await getCaseStudies({ featured: true })).slice(0, home.caseStudies?.count || 3) : [];
  const work = (featured.length ? featured : all).slice(0, home.work?.count || 6);
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  const about = renderMarkdown(home.about?.body).html;
  const offer = Object.fromEntries(menu.map((s) => [s.slug, { name: s.name, price: fromPrice(s.from) || 'Custom quote' }]));
  const needs = priceNeeds(services);
  const map = on('clientMap') ? mapOf(all) : { pins: [] };

  return (
    <>
      <JsonLd builtin="home" data={buildGraph(site, [on('hero') && serviceListNode(STORY.flatMap((s) => s.services || []).map((x) => menu.find((s) => s.slug === x)).filter(Boolean), 'What a brand needs, step by step'), on('faq') && faqNode(home.faq?.items)])} />
      <script dangerouslySetInnerHTML={{ __html: FRESH }} />
      <HomeMotion />
      <SystemSections layout={layout} tops={['hero']} parts={{
        hero: () => (
          <BrandStory services={offer} projects={work}>
          <section className="relative overflow-hidden">
            <PixelField className="pxf-corner" density={0.4} />
            <div className="shell relative grid items-center gap-x-10 gap-y-14 pb-16 pt-32 lg:min-h-[min(100svh,960px)] lg:grid-cols-[1.08fr_1fr] lg:pb-20">
              <div>
                <h1 className="h-display">{home.hero.headline}</h1>
                <p className="mt-8 max-w-[34rem] text-xl leading-relaxed">{home.hero.intro}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn bg-white px-7 py-4 text-[1.05rem] text-[#160A3E] hover:bg-[#E9E2FF]">{home.hero.primaryLabel}</Link>
                  <Link href="/portfolio" className="btn-ghost px-7 py-4 text-[1.05rem]">{home.hero.secondaryLabel}</Link>
                </div>
                {site.available && <p className="mt-8 flex items-center gap-2.5 text-muted"><span className="h-2.5 w-2.5 rounded-[2px] bg-good" />{site.availabilityText}. Replies {String(site.replyTime || '').toLowerCase()}.</p>}
              </div>
              <div className="mx-auto w-full max-w-[34rem] lg:max-w-none lg:pl-4"><HeroN projects={only(work, ['slug', 'title', 'industry', 'scrollImage'])} /></div>
            </div>
          </section>
          </BrandStory>
        ),
        brandPlan: (b) => <section id="your-plan" className="section relative bg-base"><PixelEdge /><div className="shell"><Head b={b} /><BrandPlan services={offer} /></div></section>,
        wall: () => (
          <section data-theme="dark" className="relative bg-base text-body" aria-label="Sites we have built"><PixelEdge /><WorkWall projects={all} max={home.wall?.count} count={all.length} /></section>
        ),
        concepts: (b) => <section id="concepts" data-theme="dark" className="section relative bg-base text-body"><PixelEdge /><div className="shell"><Head b={b} /><ConceptGallery /></div></section>,
        clientMap: (b) => map.pins.length > 4 && <section id="clients" className="section bg-raised/60"><div className="shell"><Head b={b} /><ClientMap {...map} /></div></section>,
        styleStudio: (b) => <section id="your-style" className="section"><div className="shell"><Head b={b} /><StyleStudio /></div></section>,
        missedCalls: (b) => <section id="missed-calls" data-theme="dark" className="section relative bg-base text-body"><PixelEdge /><div className="shell"><Head b={b} /><MissedCalls /></div></section>,
        journey: () => <Journey heading={home.journey?.heading} intro={home.journey?.intro} />,
        services: () => svc.length > 0 && (
          <section id="services" className="section relative bg-base">
            <PixelEdge />
            <div className="shell">
              <SectionHead title={home.services.heading} intro={home.services.intro} />
              <ServicesExplorer services={svc} />
            </div>
          </section>
        ),
        work: (b) => (
          <section id="work" className="section relative bg-raised/60">
            <PixelEdge />
            <div className="shell">
              <SectionHead title={home.work.heading} intro={home.work.intro}><Link href="/portfolio" className="btn-primary">See all projects</Link></SectionHead>
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
                {work.map((p, i) => <div key={p.slug} className={placed(i).span}><ProjectCard project={p} look={b.cardLook} aspect={placed(i).aspect} /></div>)}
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
          <section id="process" data-theme="dark" className="section relative bg-base text-body">
            <PixelEdge />
            <BuildScene heading={home.process.heading} steps={home.process.steps || []} project={work[0]} />
          </section>
        ),
        pricing: () => needs.length > 0 && (
          <section id="pricing" className="section relative bg-base">
            <PixelEdge />
            <div className="shell">
              <SectionHead title={home.pricing.heading} intro={home.pricing.intro}><Link href="/pricing" className="btn-ghost">See every package</Link></SectionHead>
              <PriceFinder needs={needs} />
            </div>
          </section>
        ),
        caseStudies: () => cases.length > 0 && (
          <section id="case-studies" className="section bg-raised/60">
            <div className="shell">
              <SectionHead title={home.caseStudies?.heading} intro={home.caseStudies?.intro}><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead>
              <div className="pile space-y-6" data-noreveal>{cases.map((c, i) => <div key={c.slug} style={{ '--i': i }}><CaseStudyCard c={c} variant="feature" /></div>)}</div>
            </div>
          </section>
        ),
        platforms: () => (home.tools || []).length > 5 && (
          <section className="overflow-hidden py-16 sm:py-24">
            <h2 className="sr-only">Platforms and tools we work with</h2>
            <div className="plat">{[0, 1].flatMap((k) => home.tools.map((t, i) => <span key={k + t} aria-hidden={k === 1} style={{ '--c': ['#00CFFF', '#4B5BFF', '#8B45FF', '#E04BFF'][i % 4] }}>{t}</span>))}</div>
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
            <div className="shell">
              <SectionHead title={home.blog.heading} intro={home.blog.intro}><Link href="/blog" className="btn-ghost">All articles</Link></SectionHead>
              <div className="odd-last grid gap-8 md:grid-cols-2 xl:grid-cols-3">{posts.slice(0, Math.max(3, home.blog.count || 3)).map((p) => <PostCard key={p.slug} post={p} cats={catMap} />)}</div>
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
          <ClosingBand big heading={home.cta.heading} text={home.cta.body} label={home.hero.primaryLabel}>
            {site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost !bg-base !px-8 !py-5 !text-[1.1rem] hover:!bg-raised">Message us on WhatsApp</a>}
            {site.email && <a href={`mailto:${site.email}`} className="mt-2 self-center bg-base px-3 py-1 text-center text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{site.email}</a>}
          </ClosingBand>
        ),
      }} />
    </>
  );
}
