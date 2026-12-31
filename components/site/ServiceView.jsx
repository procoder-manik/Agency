import Link from '@/components/site/QuickLink';
import Faq from './Faq';
import ProjectCard from './ProjectCard';
import CaseStudyCard from './CaseStudyCard';
import PitchSiteCard from './PitchSiteCard';
import ContactForm from './ContactForm';
import AppCard from './AppCard';
import SectionHead from './SectionHead';
import PageHead from './agency/PageHead';
import PxFrame from './agency/PxFrame';
import { Arrow } from './agency/Chapters';
import { Facts, StoryRow, Points, AskPanel } from './agency/Story';
import { PackageGrid } from './PricingTabs';
import { stepOf, stepInfo } from '@/lib/brand-story';
import { fromPrice } from '@/lib/from-price';
import { inSentence } from '@/lib/utils';
import { headShots } from '@/lib/img';
import { renderMarkdown } from '@/lib/markdown';

const All = ({ href, children }) => <Link href={href} className="btn-ghost">{children}</Link>;

/* /services/<slug>: everything about one service, its packages with Buy buttons, related work, questions and a contact form.
   The 3D shape at the top is the one of the service's step in the brand story (lib/brand-story.js). */
export default function ServiceView({ s, projects = [], cases = [], pitch = [], apps = [], others = [], specials = [] }) {
  const step = stepInfo(stepOf(s));
  const html = s.content?.trim() ? renderMarkdown(s.content).html : '';
  const pts = (s.highlights || []).filter((h) => h.title);
  const steps = (s.process || []).filter((p) => p.title);
  const faqs = (s.faqs || []).filter((f) => f.q && f.a);
  const stats = (s.stats || []).filter((x) => x.value && x.label).slice(0, 4);
  const packages = s.packages || [];
  const work = [
    projects.length > 0 && ['Work we have done like this', '', ['/portfolio', 'All projects'], projects.map((p, i) => <ProjectCard key={p.slug} project={p} priority={i < 2} />)],
    apps.length > 0 && ['Products we have built', 'Our own apps and software, designed, built and run by us.', ['/apps', 'All products'], apps.map((a) => <AppCard key={a.slug} app={a} />)],
    pitch.length > 0 && ['Websites we made for local businesses', 'One-page websites designed for real businesses. Open any of them to see it live.', ['/portfolio#websites', 'See all'], pitch.map((x) => <PitchSiteCard key={x.slug} site={x} />)],
  ].filter(Boolean);

  return (
    <article>
      <PageHead title={s.headline || (s.name.length < 6 ? `${s.name} services` : s.name)} intro={s.tagline || s.summary} shape={s.cover ? undefined : step.shape} shots={!s.cover && step.shape === 'browser' ? headShots(projects) : undefined}
        crumbs={[['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]]} aside={s.cover ? <PxFrame src={s.cover} eager /> : undefined}>
        <div className="mt-9 flex flex-wrap gap-3">
          {packages.length > 0 && <a href="#packages" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">See packages and prices</a>}
          <Link href={s.ctaHref || `/contact?service=${encodeURIComponent(s.name)}`} className={packages.length ? 'btn-ghost' : 'btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]'}>{s.ctaLabel || 'Talk about your project'}</Link>
        </div>
        {(s.idealFor || []).length > 0 && <p className="mt-8 max-w-xl">Good for <span className="text-ink">{s.idealFor.join(', ')}</span></p>}
      </PageHead>
      {stats.length > 0 && <div data-theme="dark" className="bg-base pb-14 text-body"><div className="shell"><Facts big items={stats.map((x) => [x.label, x.value])} /></div></div>}

      {(html || pts.length > 0 || steps.length > 0 || (s.deliverables || []).length > 0) && (
        <div className="shell py-16 sm:py-24">
          {pts.length > 0 && <StoryRow title="What you get" intro={step.need && `You need this when ${step.need}`}><Points items={pts} /></StoryRow>}
          {html && <StoryRow title="In plain words"><div className="prose-site" dangerouslySetInnerHTML={{ __html: html }} /></StoryRow>}
          {steps.length > 0 && <StoryRow title="How it goes" intro="From the first call to the day it is yours."><Points steps items={steps} /></StoryRow>}
          {(s.deliverables || []).length > 0 && (
            <StoryRow title="In your hands at the end">
              <ul className="ticks">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
              {(s.tools || []).length > 0 && <p className="mt-8 text-[1.05rem] text-muted">Made with <span className="text-ink">{s.tools.join(', ')}</span></p>}
            </StoryRow>
          )}
        </div>
      )}

      {packages.length > 0 && (
        <section id="packages" className="section scroll-mt-16 bg-raised/60">
          <div className="shell">
            <SectionHead title="Pick a package" intro="Clear prices up front. Buy online and we start within two working days, or ask for a quote if your project is bigger."><All href="/pricing">All prices</All></SectionHead>
            <PackageGrid packages={packages} />
          </div>
        </section>
      )}

      {(work.length > 0 || cases.length > 0) && (
        <section id="work" className="section scroll-mt-16">
          <div className="shell space-y-20 sm:space-y-28">
            {work.map(([title, intro, to, cards]) => (
              <div key={title}>
                <SectionHead title={title} intro={intro}><All href={to[0]}>{to[1]}</All></SectionHead>
                <div className={cards.length === 3 || cards.length === 6 ? 'work-grid work-3' : 'work-grid'}>{cards.map((c) => <div key={c.key}>{c}</div>)}</div>
              </div>
            ))}
            {cases.length > 0 && (
              <div>
                <SectionHead title="What it changed for them"><All href="/case-studies">All case studies</All></SectionHead>
                {cases.length === 1 ? <CaseStudyCard c={cases[0]} variant="feature" /> : <div className="grid gap-6 md:grid-cols-2 lg:gap-8">{cases.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>}
              </div>
            )}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <div className="shell py-16 sm:py-24">
          <StoryRow title="Asked before you start" intro={<>Something else on your mind? <Link href="/contact" className="text-ink underline underline-offset-4">Ask us directly</Link>.</>}><Faq items={faqs} /></StoryRow>
        </div>
      )}

      {others.length > 0 && (
        <div className="shell pb-16 sm:pb-24">
          <StoryRow title="Often paired with this" className="border-t">
            <ul className="bst-list !mt-0 !max-w-none">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`}><span>{o.name}</span><em>{fromPrice(o.from)}</em><Arrow /></Link></li>)}</ul>
          </StoryRow>
          {specials.length > 0 && <StoryRow title="In more detail"><ul className="bst-list !mt-0 !max-w-none">{specials.map((x) => <li key={x.href}><Link href={x.href}><span>{x.label}</span><Arrow /></Link></li>)}</ul></StoryRow>}
        </div>
      )}

      <AskPanel heading={s.ctaHeading || 'Ready to start?'} text={s.ctaText || `Tell us what you need. We reply within one working day with a clear plan and a fixed price for your ${inSentence(s.name)} project.`}>
        <ContactForm services={[]} defaultService={s.name} subject={`Enquiry: ${s.name}`} />
      </AskPanel>
    </article>
  );
}
