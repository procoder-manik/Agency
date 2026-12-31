import { Fragment } from 'react';
import Link from '@/components/site/QuickLink';
import { ArrowRight, Quote } from 'lucide-react';
import { getProjects, getPosts, getCategories, getServicesWithPackages, getApps, getSettings, getCaseStudies, getForm, getPitchSites } from '@/lib/data';
import CaseGrid from '../CaseGrid';
import PageHead from '../agency/PageHead';
import PxFrame from '../agency/PxFrame';
import ClosingBand from '../agency/ClosingBand';
import NextChapter from '../agency/NextChapter';
import { Facts } from '../agency/Story';
import { headShots, dims } from '@/lib/img';
import { caseStudiesOn } from '@/lib/features';
import { renderMarkdown } from '@/lib/markdown';
import { videoEmbed, cn, forPricing } from '@/lib/utils';
import ProjectCard from '../ProjectCard';
import PostCard from '../PostCard';
import PricingTabs, { PackageGrid } from '../PricingTabs';
import CardLayout from '../cards/CardLayout';
import Faq from '../Faq';
import Marquee from '../Marquee';
import ContactForm from '../ContactForm';
import { FormView } from './later';
import Cards from '../cards/Cards';
import Timeline from '../Timeline';
import AppCard from '../AppCard';
import PitchCardsLive from '../PitchCardsLive';
import HtmlBlock from '../HtmlBlock';
import Reveal from '../Reveal';
import VideoShowcase from '../VideoShowcase';
import ClientMap from '../agency/ClientMap';
import WorkWall from '../agency/WorkWall';
import PixelEdge from '../agency/PixelEdge';
import { mapOf } from '@/lib/client-pins';
import { SHAPE_NAMES } from '@/lib/blocks';

const BG = { surface: 'bg-surface/50 border-y border-line', grid: 'grid-paper', accent: '' };
const ext = (h = '') => /^https?:/.test(h);
const Btn = ({ b, primary, light }) => (b?.label && b?.href
  ? <Link href={b.href} target={ext(b.href) ? '_blank' : undefined} className={light ? (primary ? 'btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]' : 'btn-ghost') : primary ? 'btn-primary' : 'btn-ghost'}>{b.label}{primary && !light && <ArrowRight size={16} />}</Link>
  : null);
const Head = ({ heading, intro, center }) => (heading || intro ? (
  <div className={cn('mb-12', center && 'text-center')}>
    {heading && <h2 className={cn('h-section max-w-[20ch]', center && 'mx-auto')}>{heading}</h2>}
    {intro && <p className={cn('lede mt-4', center && 'mx-auto')}>{intro}</p>}
  </div>) : null);

/* A still 3D shape for a card (the live cubes stay with the page's own shape). */
const CubeStill = ({ shape }) => <img src={`/cubes/${shape}-560.webp`} alt="" width="560" height="482" loading="lazy" decoding="async" />; // eslint-disable-line @next/next/no-img-element

/* shape: the 3D shape beside the first title. chapter: this page's address when it is a part of the site's story (NextChapter.jsx). */
export default async function Blocks({ blocks = [], atTop = true, shape = 'mark', chapter }) {
  const list = blocks.filter((b) => b && !b.hidden && b.type);
  if (!list.length) return null;
  const need = new Set(list.map((b) => b.type));
  const [cats, services, apps, home] = await Promise.all([
    need.has('posts') ? getCategories() : [], need.has('pricing') ? getServicesWithPackages() : [],
    need.has('apps') ? getApps() : [], need.has('faq') || need.has('testimonials') ? getSettings('home') : {},
  ]);
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c]));
  const top = atTop && list[0].type === 'hero' && !list[0].image && shape === 'browser' ? headShots(await getProjects()) : [];
  const ctx = { catMap, services, apps, home, shape, top };
  const end = chapter ? (list[list.length - 1].type === 'cta' ? list.length - 1 : list.length) : -1; // the next chapter comes before the closing panel
  return <>{list.map((b, i) => <Fragment key={i}>{i === end && <NextChapter from={chapter} />}<Block b={b} first={atTop && i === 0} ctx={ctx} /></Fragment>)}{end === list.length && <NextChapter from={chapter} />}</>;
}

async function Block({ b, first, ctx }) {
  const wrap = (children, cls = '') => (
    <section id={b.anchor || (b.type === 'pitchSites' ? 'websites' : undefined)} className={cn('relative', first ? 'pb-16 pt-36 sm:pt-44' : 'py-16 sm:py-24', BG[b.background], cls)}>
      <div className="shell relative">{children}</div>
    </section>
  );
  switch (b.type) {
    case 'hero': {
      if (first) return (
        <PageHead title={b.heading} intro={b.text} shape={b.image ? undefined : ctx.shape} shots={ctx.top} aside={b.image ? <PxFrame src={b.image} eager /> : undefined}>
          {(b.primary?.label || b.secondary?.label) && <div className="mt-9 flex flex-wrap gap-3"><Btn b={b.primary} primary light /><Btn b={b.secondary} light /></div>}
        </PageHead>);
      const c = b.align === 'center';
      return wrap(
        <div className={cn('grid items-center gap-12', b.image && !c && 'lg:grid-cols-[1.2fr_1fr]')}>
          <div className={cn(c && 'mx-auto max-w-4xl text-center')}>
            <h2 className="h-display">{b.heading}</h2>
            {b.text && <p className={cn('mt-6 max-w-2xl text-lg text-muted sm:text-xl', c && 'mx-auto')}>{b.text}</p>}
            <div className={cn('mt-9 flex flex-wrap gap-3', c && 'justify-center')}><Btn b={b.primary} primary /><Btn b={b.secondary} /></div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {b.image && <img loading="lazy" decoding="async" src={b.image} {...dims(b.image)} alt="" className={cn('w-full rounded-2xl border border-line object-cover', c && 'mx-auto mt-12 max-w-5xl')} />}
        </div>);
    }
    case 'richText':
      return wrap(<div className={cn('prose-site', b.width !== 'wide' && 'mx-auto max-w-[70ch]')} dangerouslySetInnerHTML={{ __html: renderMarkdown(b.content).html }} />);
    case 'split':
      return wrap(
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {b.image && <Reveal className={b.imageSide === 'left' ? '' : 'lg:order-2'}><img src={b.image} {...dims(b.image)} alt="" loading="lazy" decoding="async" className="w-full rounded-2xl border border-line object-cover" /></Reveal>}
          <div>
            {b.heading && <h2 className="h-section">{b.heading}</h2>}
            <div className="prose-site mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(b.body).html }} />
            <div className="mt-8"><Btn b={b.button} primary /></div>
          </div>
        </div>);
    case 'cards': case 'features': case 'steps': {
      const tmpl = b.template || (b.type === 'steps' ? 'numbered' : 'service');
      const items = (b.items || []).map((x) => ({ ...x, meta: x.meta || x.time }));
      return wrap(<>
        <Head heading={b.heading} intro={b.intro} />
        <Cards cfg={{ ...b, template: tmpl, columns: b.columns || (b.type === 'steps' ? '4' : '3'), items }} /></>);
    }
    case 'timeline':
      return wrap(<><Head heading={b.heading} intro={b.intro} /><Timeline items={b.items || []} className="mx-auto max-w-3xl" /></>);
    case 'stats':
      return wrap(<>
        <Head heading={b.heading} />
        <Facts big items={(b.items || []).map((s) => [s.label, s.value])} /></>);
    case 'projects': {
      const all = await getProjects(b.source === 'featured' ? { featured: true } : {});
      return wrap(<>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><Head heading={b.heading} intro={b.intro} /><Link href="/portfolio" className="btn-ghost mb-12">All projects <ArrowRight size={16} /></Link></div>
        <CardLayout layout={b.layout} columns={b.columns || 3} autoplay={b.autoplay} interval={b.interval} label="Projects">{all.slice(0, b.count || 3).map((p) => <ProjectCard key={p.slug} project={p} look={b.cardLook} />)}</CardLayout></>);
    }
    case 'posts': {
      const posts = await getPosts({ category: b.category || undefined, kind: b.category ? undefined : 'article', limit: b.count || 3 });
      return wrap(<><Head heading={b.heading} /><CardLayout layout={b.layout} columns={b.columns || 3} autoplay={b.autoplay} interval={b.interval} label="Posts">{posts.map((p) => <PostCard key={p.slug} post={p} cats={ctx.catMap} />)}</CardLayout></>);
    }
    case 'pricing': {
      const svc = b.service ? ctx.services.filter((s) => s.slug === b.service) : ctx.services;
      return wrap(<>
        <Head heading={b.heading} intro={b.intro} />
        {b.service && svc[0]
          ? <PackageGrid packages={svc[0].packages} lay={b} />
          : <PricingTabs services={forPricing(svc)} compact lay={b} />}</>);
    }
    case 'caseStudies': {
      if (!caseStudiesOn(await getSettings('site'))) return null;
      const cs = (await getCaseStudies()).slice(0, b.count || 3);
      return cs.length ? wrap(<><Head heading={b.heading} intro={b.intro} /><CaseGrid list={cs} /></>) : null;
    }
    case 'pitchSites': {
      const sites = await getPitchSites({ all: b.source === 'all', limit: b.count || 6 });
      // The cards refresh themselves in the browser, so new websites show even while this page is a saved copy.
      return wrap(<><Head heading={b.heading} intro={b.intro} /><PitchCardsLive initial={sites} all={b.source === 'all'} limit={b.count || 6} tabs={b.tabs !== false} layout={b.layout} columns={b.columns || 3} autoplay={b.autoplay} interval={b.interval} look={b.cardLook} perPage={b.perPage} />
        {(b.viewAll ?? b.layout === 'carousel') && <div className="mt-14 flex justify-center"><Link href={b.viewAllHref || '/portfolio#websites'} className="btn-primary">{b.viewAllLabel || 'View all websites'} <ArrowRight size={16} /></Link></div>}</>);
    }
    case 'apps':
      return ctx.apps.length ? wrap(<><Head heading={b.heading} intro={b.intro} /><div className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">{ctx.apps.map((a) => <AppCard key={a.slug} app={a} />)}</div></>) : null;
    case 'testimonials': {
      const items = b.useSite ? ctx.home.testimonials?.items || [] : b.items || [];
      return wrap(<>
        <Head heading={b.heading} />
        <CardLayout layout={b.layout} columns={b.columns || 3} autoplay={b.autoplay} interval={b.interval} label="Reviews">
          {items.map((t, k) => (
            <figure key={k} className="card flex h-full flex-col p-7">
              <Quote size={24} className="text-signal" />
              <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-ink">{t.quote}</blockquote>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">{t.avatar && <img src={t.avatar} alt="" className="h-10 w-10 rounded-full" loading="lazy" />}<span><span className="block font-semibold text-ink">{t.name}</span><span className="text-sm text-muted">{t.source}</span></span></figcaption>
            </figure>
          ))}
        </CardLayout></>);
    }
    case 'crew':
      return (
        <section id={b.anchor || undefined} data-theme="dark" className="section relative bg-base text-body">
          <PixelEdge />
          <div className="shell">
            <Head heading={b.heading} intro={b.intro} />
            <ul className="crew">{(b.items || []).map((x, k) => (
              <li key={k}>
                <div className="crew-art">{SHAPE_NAMES.includes(x.shape) && <CubeStill shape={x.shape} />}</div>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
                {x.tags && <p className="crew-tags">{x.tags}</p>}
                {x.href && <Link href={x.href} className="crew-link">{x.linkLabel || 'See the service'}<ArrowRight size={17} aria-hidden="true" /></Link>}
              </li>))}</ul>
          </div>
        </section>);
    case 'versus': {
      const rows = (b.items || []).filter((x) => x.label);
      return wrap(<>
        <Head heading={b.heading} intro={b.intro} />
        <div className="price-table versus" tabIndex={0} role="region" aria-label={b.heading || 'Comparison'}>
          <table>
            <thead><tr><td />{[b.colA, b.colB, b.colC].filter(Boolean).map((c, k) => <th key={c} scope="col" data-us={k === 0 || undefined}>{c}</th>)}</tr></thead>
            <tbody>{rows.map((x) => <tr key={x.label}><th scope="row">{x.label}</th>{[[b.colA, x.a], [b.colB, x.b], [b.colC, x.c]].filter(([c]) => c).map(([c, v], k) => <td key={c} data-us={k === 0 || undefined}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div></>);
    }
    case 'siteWall': {
      const all = await getProjects();
      return <section data-theme="dark" className="relative bg-base text-body" aria-label={b.heading || 'Sites we have built'}><PixelEdge /><WorkWall projects={all} max={b.count} count={all.length} /></section>;
    }
    case 'clientMap': {
      const map = mapOf(await getProjects());
      return map.pins.length > 4 ? wrap(<><Head heading={b.heading} intro={b.intro} /><ClientMap {...map} /></>) : null;
    }
    case 'logos':
      return wrap(<>{b.heading && <p className="mb-8 text-center text-sm text-muted">{b.heading}</p>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Marquee>{(b.images || []).map((l, k) => <img key={k} src={l} alt="" className="h-12 w-auto opacity-70" loading="lazy" />)}</Marquee></>);
    case 'gallery':
      return wrap(<><Head heading={b.heading} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className={cn('grid gap-5 sm:grid-cols-2', b.columns === '3' && 'lg:grid-cols-3')}>{(b.images || []).map((g, k) => <img key={k} src={g} alt="" loading="lazy" className="w-full rounded-2xl border border-line object-cover" />)}</div></>);
    case 'video': {
      const v = videoEmbed({ provider: 'other', url: b.url });
      return v ? wrap(<div className="relative">
        {(b.heading || b.caption) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {b.heading && <h2 className="h-section">{b.heading}</h2>}
            {b.caption && <p className="lede mx-auto mt-4">{b.caption}</p>}
          </div>
        )}
        <VideoShowcase src={v.src} type={v.type} poster={b.poster} title={b.heading} label={b.frameLabel || undefined} duration={b.duration} />
      </div>) : null;
    }
    case 'faq': {
      const items = b.useSite ? ctx.home.faq?.items || [] : b.items || [];
      return wrap(<div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]"><h2 className="h-section max-w-[12ch]">{b.heading}</h2><Faq items={items} /></div>);
    }
    case 'cta':
      return (
        <ClosingBand id={b.anchor || undefined} heading={b.heading} text={b.body} label={b.primary?.label || ''} href={b.primary?.href || '/contact'} second={b.secondary?.label && b.secondary?.href ? b.secondary : undefined} />);
    case 'contactForm': {
      const svcs = await getServicesWithPackages();
      return wrap(<div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]"><div><h2 className="h-section">{b.heading}</h2>{b.intro && <p className="lede mt-5">{b.intro}</p>}</div><ContactForm services={svcs.map((s) => s.name)} /></div>);
    }
    case 'form': {
      const form = await getForm(b.form);
      if (!form) return null;
      const stacked = b.layout === 'stacked';
      return wrap(<div className={cn('grid gap-12', !stacked && 'lg:grid-cols-[1fr_1.4fr]', stacked && 'mx-auto max-w-3xl')}>{(b.heading || b.intro) && <div>{b.heading && <h2 className="h-section">{b.heading}</h2>}{b.intro && <p className="lede mt-5">{b.intro}</p>}</div>}<FormView form={form} /></div>);
    }
    case 'spacer':
      return <div className={cn('shell', { sm: 'py-6', md: 'py-12', lg: 'py-20' }[b.size || 'md'])}>{b.divider && <hr className="border-line" />}</div>;
    case 'html':
      return <section className="shell py-8"><HtmlBlock code={b.code} /></section>;
    default:
      return null;
  }
}
