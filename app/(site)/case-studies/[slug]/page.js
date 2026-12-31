import Link from '@/components/site/QuickLink';
import InquiryContext from '@/components/site/InquiryContext';
import { seoMeta, fitTitle, fillText } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getCaseStudy, getCaseStudies, getAllSettings } from '@/lib/data';
import { renderMarkdown } from '@/lib/markdown';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import PxFrame from '@/components/site/agency/PxFrame';
import SectionHead from '@/components/site/SectionHead';
import { Facts, StoryRow, Points, SiteShot } from '@/components/site/agency/Story';
import Blocks from '@/components/site/blocks/Blocks';
import CaseStudyCard from '@/components/site/CaseStudyCard';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs, caseNode } from '@/lib/schema';
import { caseStudiesOn } from '@/lib/features';
import { hostOf, fmtDate } from '@/lib/utils';

export const dynamic = 'force-static'; // the 404 page reads headers(); without this a build with an empty database makes every page here answer 500
export const revalidate = 600;
export async function generateStaticParams() { return (await getCaseStudies()).map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getCaseStudy(slug);
  if (!c) return {};
  return seoMeta(c, { title: fitTitle(`${c.client} case study: ${c.title}`, `${c.title}: ${c.client}`, c.industry && `${c.client} case study: ${c.industry} website`, `${c.client} case study`), description: fillText(c.summary, 'See what was wrong, what we did and what changed.'), image: c.cover, path: `/case-studies/${c.slug}`, type: 'article', ogKind: 'case', ogSub: c.industry });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const [{ site }, c, all] = await Promise.all([getAllSettings(), getCaseStudy(slug), getCaseStudies()]);
  if (!caseStudiesOn(site) || !c) notFound();
  const idx = all.findIndex((x) => x.slug === c.slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;
  const metrics = (c.metrics || []).filter((m) => m.label && (m.after || m.value));
  const challenges = (c.challenges || []).filter((x) => x.title || x.body);
  const approach = (c.approach || []).filter((x) => x.title || x.body);
  const hasQuote = c.testimonial?.quote?.trim();
  const facts = [['Client', c.client], ['Industry', c.industry], ['Duration', c.duration], ['Platform', c.platform], ['Location', c.location], ['Team', c.team]].filter(([, v]) => v);

  return (
    <article>
      <InquiryContext type="case-study" name={c.title} category={c.industry} />
      <JsonLd item={c} data={buildGraph(site, [crumbs([['Home', '/'], ['Case studies', '/case-studies'], [c.client || c.title, `/case-studies/${c.slug}`]]), caseNode(c)])} />

      <PageHead title={c.title} intro={c.summary} tail crumbs={[['Home', '/'], ['Case studies', '/case-studies'], [c.client || c.title, `/case-studies/${c.slug}`]]}>
        <div className="mt-9 flex flex-wrap gap-3">
          {c.liveUrl && <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">Visit {hostOf(c.liveUrl)} <ArrowUpRight size={17} /></a>}
          {c.project && <Link href={`/portfolio/${c.project}`} className="btn-ghost">See the project page</Link>}
        </div>
      </PageHead>

      <section className="shell head-tail">
        {c.scrollImage ? <SiteShot src={c.scrollImage} alt={`${c.client} website`} /> : c.cover && <PxFrame src={c.cover} width={1400} aspect="aspect-[16/9]" eager className="px-big" />}
        <Facts big={metrics.length > 0} items={metrics.length ? metrics.slice(0, 4).map((m) => [m.label, m.after || m.value, m.after && m.before]) : facts} className="mt-12" />
      </section>

      <div className="shell py-16 sm:py-24">
        {(c.overview || (metrics.length > 0 && facts.length > 0)) && (
          <StoryRow id="overview" title="Who they are">
            {c.overview && <p className="text-[1.25rem] leading-relaxed text-ink">{c.overview}</p>}
            {metrics.length > 0 && <Facts items={facts} className="mt-10" />}
          </StoryRow>
        )}
        {challenges.length > 0 && <StoryRow id="challenge" title="Before" intro={c.challengeIntro}><Points items={challenges} /></StoryRow>}
        {approach.length > 0 && <StoryRow id="approach" title="What we did" intro={c.approachIntro}><Points steps items={approach} /></StoryRow>}
        {(c.results || metrics.length > 4) && (
          <StoryRow id="results" title="Now" intro={c.resultsIntro}>
            {c.results && <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(c.results).html }} />}
            {metrics.length > 4 && <Facts className="mt-10" items={metrics.slice(4).map((m) => [m.label, m.after || m.value, m.after && m.before])} />}
          </StoryRow>
        )}
        {hasQuote && (
          <StoryRow title="In their words">
            <figure>
              <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug text-ink">{c.testimonial.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {c.testimonial.avatar && <img loading="lazy" decoding="async" src={c.testimonial.avatar} alt="" className="h-12 w-12 rounded-lg object-cover" />}
                <span><span className="block font-medium text-ink">{c.testimonial.name}</span><span className="text-muted">{c.testimonial.role}</span></span>
              </figcaption>
            </figure>
          </StoryRow>
        )}
        {c.gallery?.length > 0 && (
          <StoryRow title="A closer look">
            <div className="grid gap-6 sm:grid-cols-2">
              {c.gallery.map((g, i) => <div key={g} className="group"><PxFrame src={g} site alt={`${c.client}, page ${i + 1}`} aspect="aspect-[8/7]" /></div>)}
            </div>
          </StoryRow>
        )}
        {(c.technologies?.length > 0 || c.publishedAt) && <p className="mt-10 text-[1.05rem] text-muted">{c.technologies?.length > 0 && <>Built with <span className="text-ink">{c.technologies.join(', ')}</span>. </>}{c.publishedAt && <>Published {fmtDate(c.publishedAt, { month: 'long', year: 'numeric' })}.</>}</p>}
      </div>

      <Blocks blocks={c.blocks} />

      {next && <section className="section bg-raised/60"><div className="shell"><SectionHead title="The next story"><Link href="/case-studies" className="btn-ghost">All case studies</Link></SectionHead><CaseStudyCard c={next} variant="feature" /></div></section>}
      <ClosingBand heading="Facing a similar problem?" label="Start a project">{site.calendly && <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-ghost !bg-base !px-8 !py-5 !text-[1.1rem] hover:!bg-raised">Book a call</a>}</ClosingBand>
    </article>
  );
}
