import Link from '@/components/site/QuickLink';
import { seoMeta, fitTitle, fillText } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getProject, getProjects, getSettings, getServicePages } from '@/lib/data';
import RelatedServices from '@/components/site/RelatedServices';
import InquiryContext from '@/components/site/InquiryContext';
import { servicesForProject } from '@/lib/related';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import PxFrame from '@/components/site/agency/PxFrame';
import SectionHead from '@/components/site/SectionHead';
import { Facts, StoryRow, SiteShot } from '@/components/site/agency/Story';
import ProjectCard, { platformLabel } from '@/components/site/ProjectCard';
import JsonLd from '@/components/site/JsonLd';
import { renderMarkdown } from '@/lib/markdown';
import { buildGraph, crumbs, projectNode } from '@/lib/schema';
import { fmtDate, projectDuration, videoEmbed, hostOf, inSentence } from '@/lib/utils';
import { statusLabel } from '@/lib/project-ai-options';

export const dynamic = 'force-static'; // the 404 page reads headers(); without this a build with an empty database makes every page here answer 500
export const revalidate = 600;
export const dynamicParams = true;
export async function generateStaticParams() { return (await getProjects()).map((x) => ({ slug: x.slug })); }

export async function generateMetadata(props) {
  const params = await props.params;
  const p = await getProject(params.slug);
  if (!p) return {};
  const img = p.useScrollAsBanner ? p.scrollImage : p.bannerImage || p.scrollImage;
  return seoMeta(p, { title: fitTitle(`${p.title}: ${p.industry ? `${p.industry} website` : 'website'}`, `${p.title}: ${p.industry || 'website'}`, `${p.title} website`), description: fillText(p.summary, `See the ${p.industry ? `${inSentence(p.industry)} ` : ''}website, how it was built and what we delivered.`), image: img, path: `/portfolio/${p.slug}`, ogKind: 'project', ogSub: p.industry });
}

export default async function ProjectPage(props) {
  const params = await props.params;
  const [p, all, site] = await Promise.all([getProject(params.slug), getProjects(), getSettings('site')]);
  if (!p) notFound();
  const idx = all.findIndex((x) => x.slug === p.slug);
  const next = all[(idx + 1) % all.length]; const prev = all[(idx - 1 + all.length) % all.length];
  // the same trade first, then the projects that follow this one: every project gets links from others
  const after = all.map((_, i) => all[(idx + 1 + i) % all.length]).filter((x) => x.slug !== p.slug);
  const more = [...after.filter((x) => x.industry === p.industry), ...after.filter((x) => x.industry !== p.industry)].slice(0, 3);
  const html = renderMarkdown(p.content).html.replace(/<(\/?)h1(?=[\s>])/g, '<$1h2'); // the project name is the page's only H1
  const video = videoEmbed(p.video);
  const numbers = (p.metrics || []).filter((m) => m.value && m.value !== '--');
  const live = statusLabel(p.workStatus); // 'In progress' or 'Ongoing care' for unfinished work
  const dur = live ? '' : projectDuration(p);
  const facts = [
    ['Client', p.client], ['Industry', p.industry], ['Platform', platformLabel(p)], ['Status', live],
    ['Started', fmtDate(p.startDate, { month: 'long', day: 'numeric', year: 'numeric' })], ['Finished', live ? '' : fmtDate(p.endDate, { month: 'long', day: 'numeric', year: 'numeric' })], ['Duration', dur],
  ].filter(([, v]) => v);

  return (
    <article>
      <InquiryContext type="project" name={p.title} category={p.industry} />
      <JsonLd item={p} data={buildGraph(site, [crumbs([['Home', '/'], ['Portfolio', '/portfolio'], [p.title, `/portfolio/${p.slug}`]]), projectNode(p)])} />
      <PageHead title={p.title} intro={p.summary} tail crumbs={[['Home', '/'], ['Portfolio', '/portfolio'], [p.title, `/portfolio/${p.slug}`]]}>
        <div className="mt-9 flex flex-wrap gap-3">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]">Visit {hostOf(p.liveUrl)} <ArrowUpRight size={17} /></a>}
          <Link href="/contact" className="btn-ghost">Get a site like this</Link>
        </div>
      </PageHead>

      <section className="shell head-tail">
        <SiteShot src={p.scrollImage || p.bannerImage} alt={p.imageAlt || `${p.title} full-page screenshot`} direction={p.scrollDirection} />
        <Facts items={facts} className="mt-10" />
      </section>

      <div className="shell py-16 sm:py-24">
        {video && (
          <StoryRow title="Video walkthrough">
            <div className="aspect-video overflow-hidden rounded-xl bg-raised">
              {video.type === 'iframe'
                ? <iframe src={video.src} title={`${p.title} walkthrough`} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
                : <video src={video.src} controls preload="metadata" className="h-full w-full" />}
            </div>
          </StoryRow>
        )}
        {html && <StoryRow title="The story"><div className="prose-site" dangerouslySetInnerHTML={{ __html: html }} /></StoryRow>}
        {(p.deliverables?.length > 0 || p.services?.length > 0) && (
          <StoryRow title={p.workStatus === 'maintenance' ? 'What we look after' : p.workStatus === 'ongoing' ? 'What we are delivering' : 'What we delivered'} intro={(p.services || []).join(', ')}>
            <ul className="ticks">{(p.deliverables?.length ? p.deliverables : p.services).map((d) => <li key={d}>{d}</li>)}</ul>
            {p.technologies?.length > 0 && <p className="mt-8 text-[1.05rem] text-muted">Built with <span className="text-ink">{p.technologies.join(', ')}</span></p>}
          </StoryRow>
        )}
        {numbers.length > 0 && <StoryRow title="In numbers"><Facts big items={numbers.map((m) => [m.label, m.value])} /></StoryRow>}
        {p.gallery?.length > 0 && (
          <StoryRow title="A closer look">
            <div className="grid gap-6 sm:grid-cols-2">
              {p.gallery.map((g, i) => <div key={g} className="group"><PxFrame src={g} site alt={`${p.title}, page ${i + 1}`} aspect="aspect-[8/7]" /></div>)}
            </div>
          </StoryRow>
        )}
      </div>

      <RelatedServices title="Services behind this project" links={servicesForProject(p, await getServicePages())} />

      <section className="section bg-raised/60">
        <div className="shell">
          <SectionHead title="More work"><Link href="/portfolio" className="btn-ghost">All projects</Link></SectionHead>
          <div className="work-grid work-3">{more.map((m) => <div key={m.slug}><ProjectCard project={m} /></div>)}</div>
        </div>
      </section>

      <nav className="shell turn-page" aria-label="More projects">
        <Link href={`/portfolio/${prev.slug}`}><span>Previous project</span>{prev.title}</Link>
        <Link href={`/portfolio/${next.slug}`}><span>Next project</span>{next.title}</Link>
      </nav>
      <ClosingBand heading="Want a site like this?" text="Tell us about your project and get a scope and price within a day." label="Start a project" second={{ label: 'See the prices', href: '/pricing' }} />
    </article>
  );
}
