import Link from '@/components/site/QuickLink';
import { ArrowRight } from 'lucide-react';
import Icon from './Icon';
import Blocks from './blocks/Blocks';
import ProjectCard from './ProjectCard';
import SectionHead from './SectionHead';
import PageHead from './agency/PageHead';
import ClosingBand from './agency/ClosingBand';
import PxFrame, { Go } from './agency/PxFrame';
import { Facts, StoryRow, AskPanel } from './agency/Story';
import { Arrow } from './agency/Chapters';
import { fromPrice } from '@/lib/from-price';
import CaseStudyCard from './CaseStudyCard';
import ContactForm from './ContactForm';
import { renderMarkdown } from '@/lib/markdown';
import { cn, inSentence } from '@/lib/utils';

export const DESIGNS = ['aurora', 'split', 'spotlight', 'minimal'];
const href = (slug) => `/service-areas/${slug}`;

/* Place name with its flag or emoji. */
export const PlaceName = ({ area }) => <>{area?.flag ? `${area.flag} ` : ''}{area?.name}</>;

/* A card for one landing page (a service in a place). */
export function ServiceAreaCard({ sa, area, showArea = true, as: H = 'h3' }) {
  return (
    <article className="row-card group">
      <div className="min-w-0">
        <H className="pic-name"><Link href={href(sa.slug)} className="pic-link">{sa.title}</Link></H>
        <p className="pic-meta">{[showArea && area?.name, sa.niche].filter(Boolean).join(', ')}</p>
        {sa.summary && <p className="pic-text">{sa.summary}</p>}
      </div>
      <Go />
    </article>
  );
}

/* A card for one place with its pages listed inside. */
export function AreaCard({ area, pages = [], children = [] }) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="font-display text-[1.9rem] font-medium leading-tight tracking-[-0.025em] text-ink"><Link href={href(area.slug)} className="hover:text-signal"><PlaceName area={area} /></Link></h2>
      {area.summary && <p className="mt-2 text-muted">{area.summary}</p>}
      <ul className="bst-list !max-w-none">
        {[...pages.slice(0, 6), ...children].map((p) => <li key={p.slug}><Link href={href(p.slug)}><span>{p.title || <PlaceName area={p} />}</span><ArrowRight size={18} className="ml-auto" aria-hidden="true" /></Link></li>)}
      </ul>
      {!pages.length && !children.length && <p className="mt-4 text-muted">Pages are on the way.</p>}
    </div>
  );
}

/* The top of a landing page. The design chosen in the admin decides what stands beside the title:
   aurora = the map pin, split = the key points or the cover, spotlight = the agency's mark, minimal = nothing. */
function Hero({ sa, area, service, crumbs }) {
  const design = DESIGNS.includes(sa.template) ? sa.template : 'aurora';
  const pts = (sa.highlights || []).filter((h) => h.title).slice(0, 4);
  const stats = (sa.stats || []).filter((s) => s.value && s.label).slice(0, 4);
  const aside = design === 'split' ? (sa.cover ? <PxFrame src={sa.cover} eager /> : pts.length > 0 && <ul className="ticks !grid-cols-1">{pts.map((p) => <li key={p.title}>{p.title}{p.body && <span className="mt-1 block text-[1rem] text-body">{p.body}</span>}</li>)}</ul>) : undefined;
  return (
    <>
      <PageHead title={sa.headline || sa.title} intro={sa.summary} crumbs={crumbs} aside={aside || undefined} shape={{ aurora: 'pin', spotlight: 'mark' }[design]}>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href={sa.ctaHref || '/contact'} className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">{sa.ctaLabel || 'Start a project'}</Link>
          {service ? <Link href={`/pricing#${service.slug}`} className="btn-ghost">See {service.name} pricing</Link> : <a href="#proof" className="btn-ghost">See the work</a>}
        </div>
        {(area || sa.niche || sa.heroNote) && <p className="mt-7">{[area?.name, sa.niche, sa.heroNote].filter(Boolean).join('. ')}</p>}
      </PageHead>
      {stats.length > 0 && <div data-theme="dark" className="bg-base pb-14 text-body"><div className="shell"><Facts big items={stats.map((x) => [x.label, x.value])} /></div></div>}
    </>
  );
}

const Others = ({ areas }) => (areas.length > 0 ? (
  <nav className="shell pb-16 pt-6" aria-label="Other places we work"><h2 className="h-part">Other places we work</h2>
    <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-[1.15rem] font-medium">{areas.map((a) => <li key={a.slug}><Link href={href(a.slug)} className="inline-block py-2 text-ink underline decoration-line decoration-2 underline-offset-8 transition-colors hover:text-signal hover:decoration-signal"><PlaceName area={a} /></Link></li>)}</ul></nav>
) : null);

/* One landing page: a service (a niche) in a place. */
export default function ServiceAreaView({ sa, area, service, siblings = [], areas = [], projects = [], cases = [], showCases = true, workFor = false, subject }) {
  const design = DESIGNS.includes(sa.template) ? sa.template : 'aurora';
  const crumbs = [['Home', '/'], ['Service areas', '/service-areas'], ...(area ? [[area.name, href(area.slug)]] : []), [sa.title, href(sa.slug)]];
  const pts = (sa.highlights || []).filter((h) => h.title || h.body);
  const html = sa.content?.trim() ? renderMarkdown(sa.content).html : '';
  const others = areas.filter((a) => a.slug !== sa.area).slice(0, 8);
  const showPts = pts.length > 0 && design !== 'split';

  return (
    <article>
      <Hero sa={sa} area={area} service={service} crumbs={crumbs} />

      {showPts && (
        <section className="shell py-16 sm:py-24">
          <h2 className="sr-only">Why businesses work with us</h2>
          <div className={cn('grid gap-x-8 gap-y-12 sm:grid-cols-2', pts.length >= 4 ? 'lg:grid-cols-4' : pts.length === 3 ? 'lg:grid-cols-3' : '')}>
            {pts.slice(0, 4).map((h, i) => <div key={i} className="line-card"><span className="line-num"><Icon name={h.icon || 'Sparkles'} size={20} /></span><h3>{h.title}</h3>{h.body && <p>{h.body}</p>}</div>)}
          </div>
        </section>
      )}

      {html && <section className="shell py-14"><div className="prose-site mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} /></section>}

      <Blocks blocks={sa.blocks || []} atTop={false} />

      {(projects.length > 0 || (showCases && cases.length > 0)) && (
        <section id="proof" className="section scroll-mt-16 bg-raised/60">
          <div className="shell space-y-20 sm:space-y-28">
            {projects.length > 0 && (
              <div>
                <SectionHead title={workFor ? `Sites we have built for ${inSentence(sa.niche)}` : 'Sites we have built'}><Link href="/portfolio" className="btn-ghost">All work</Link></SectionHead>
                <div className={projects.length % 3 ? 'work-grid' : 'work-grid work-3'}>{projects.map((p) => <div key={p.slug}><ProjectCard project={p} /></div>)}</div>
              </div>
            )}
            {showCases && cases.length > 0 && (
              <div>
                <SectionHead title="What it changed for them"><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead>
                <div className="grid gap-6 md:grid-cols-2 lg:gap-8">{cases.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>
              </div>
            )}
          </div>
        </section>
      )}

      {siblings.length > 0 && (
        <section className="section">
          <div className="shell">
            <SectionHead title={`More in ${area?.name || 'this place'}`}>{area && <Link href={href(area.slug)} className="btn-ghost">All in {area.name}</Link>}</SectionHead>
            <div className="grid gap-x-8 sm:grid-cols-2">{siblings.map((x) => <ServiceAreaCard key={x.slug} sa={x} area={area} showArea={false} />)}</div>
          </div>
        </section>
      )}

      <Others areas={others} />
      {sa.showForm === false
        ? <ClosingBand heading={sa.ctaHeading || (area ? `Ready for more customers in ${area.name}?` : 'Ready to talk?')} text={sa.ctaText || undefined} label={sa.ctaLabel || 'Start a project'} href={sa.ctaHref || '/contact'} />
        : <AskPanel heading={sa.ctaHeading || (area ? `Ready for more customers in ${area.name}?` : 'Ready to talk?')} text={sa.ctaText || `Tell us about your ${sa.niche ? inSentence(sa.niche) : 'business'}. We reply within one working day with a clear plan and price.`}><ContactForm services={[]} defaultService={service?.name || ''} subject={subject} /></AskPanel>}
    </article>
  );
}

/* A place: its description and every landing page inside it (and inside the places within it). */
export function AreaView({ area, pages = [], children = [], childPages = {}, parent, areas = [], projects = [], services = [] }) {
  const html = area.description?.trim() ? renderMarkdown(area.description).html : '';
  const crumbs = [['Home', '/'], ['Service areas', '/service-areas'], ...(parent ? [[parent.name, href(parent.slug)]] : []), [area.name, href(area.slug)]];
  const others = areas.filter((a) => a.slug !== area.slug).slice(0, 10);
  const inside = children.filter((c) => (childPages[c.slug] || []).length);
  return (
    <article>
      <PageHead title={`Websites and SEO in ${/^United /.test(area.name) ? 'the ' : ''}${area.name}`} intro={area.summary} crumbs={crumbs} shape={area.cover ? undefined : 'pin'} aside={area.cover ? <PxFrame src={area.cover} eager /> : undefined} />
      <div className="shell py-16 sm:py-24">
        {html && <StoryRow title={`Working in ${area.name}`}><div className="prose-site" dangerouslySetInnerHTML={{ __html: html }} /></StoryRow>}
        {pages.length > 0 && <StoryRow title={`Made for businesses in ${area.name}`}><div className="grid gap-x-8 sm:grid-cols-2">{pages.map((p) => <ServiceAreaCard key={p.slug} sa={p} area={area} showArea={false} />)}</div></StoryRow>}
        {inside.map((c) => <StoryRow key={c.slug} title={<Link href={href(c.slug)} className="hover:text-signal"><PlaceName area={c} /></Link>}><div className="grid gap-x-8 sm:grid-cols-2">{childPages[c.slug].map((p) => <ServiceAreaCard key={p.slug} sa={p} area={c} showArea={false} />)}</div></StoryRow>)}
        {services.length > 0 && (
          <StoryRow title={`What we can do for you in ${area.name}`} intro="All of it works online, from the first call to the launch.">
            <ul className="bst-list !mt-0 !max-w-none">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}><span>{s.name}</span><em>{fromPrice(s.from) || 'Custom quote'}</em><Arrow /></Link></li>)}</ul>
          </StoryRow>
        )}
      </div>
      {projects.length > 0 && (
        <section className="section bg-raised/60"><div className="shell">
          <SectionHead title={`Clients in ${area.name}`} intro="Open any of them live, or read how it was made."><Link href="/portfolio" className="btn-ghost">All projects</Link></SectionHead>
          <div className={projects.length % 3 ? 'work-grid' : 'work-grid work-3'}>{projects.map((p) => <div key={p.slug}><ProjectCard project={p} /></div>)}</div>
        </div></section>
      )}
      <Blocks blocks={area.blocks || []} atTop={false} />
      <Others areas={others} />
      <ClosingBand heading={`Need a site for your business in ${area.name}?`} label="Start a project" second={{ label: 'See the prices', href: '/pricing' }} />
    </article>
  );
}
