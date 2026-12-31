import { notFound } from 'next/navigation';
import InquiryContext from '@/components/site/InquiryContext';
import { seoMeta } from '@/lib/seo';
import { getPage, getSettings, getLanding } from '@/lib/data';
import LandingPage from '@/components/site/landing/LandingPage';
import { landingMeta, landingGraph, landingKey } from '@/lib/landing';
import { renderMarkdown } from '@/lib/markdown';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs, faqNode, faqFromMarkdown } from '@/lib/schema';
import Blocks from '@/components/site/blocks/Blocks';
import { fmtDate } from '@/lib/utils';
import { shapeFor } from '@/lib/brand-story';
import PageHead from '@/components/site/agency/PageHead';

/* The first sentences of a page without a description, for search results. */
const plainText = (md = '') => String(md).split(/\n{2,}/).filter((x) => x.trim() && !/^\s*(#|[-*>|]|\d+\.)/.test(x)).join(' ').replace(/[*_`]|\[([^\]]*)\]\([^)]*\)/g, '$1');

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata(props) {
  const params = await props.params;
  const p = await getPage(params.slug);
  if (p) return seoMeta(p, { title: p.title, description: plainText(p.content), path: `/${p.slug}`, ogKind: 'page' });
  const l = await getLanding(landingKey(params.slug));
  return l ? landingMeta(l) : {};
}

export default async function CustomPage(props) {
  const params = await props.params;
  const [p, site] = await Promise.all([getPage(params.slug), getSettings('site')]);
  if (!p) {
    // Not a page: it may be a landing page (Admin > Landing pages), found by its address or any other address.
    const l = await getLanding(landingKey(params.slug));
    if (!l) notFound();
    return (<><InquiryContext type="product" name={l.name} category="Product" /><JsonLd item={l} data={buildGraph(site, landingGraph(l))} /><LandingPage l={l} /></>);
  }
  const blocks = (p.blocks || []).filter((b) => b && !b.hidden);
  const heroFirst = blocks[0]?.type === 'hero';
  const showTitle = !p.hideTitle && !heroFirst;
  const faqs = [...blocks.filter((b) => b.type === 'faq' && !b.useSite).flatMap((b) => b.items || []), ...faqFromMarkdown(p.content)];
  return (
    <>
      <JsonLd item={p} data={buildGraph(site, [crumbs([['Home', '/'], [p.title, `/${p.slug}`]]), faqNode(faqs), { '@type': 'WebPage', name: p.seoTitle || p.title, description: p.seoDescription }])} />
      {(showTitle || p.content?.trim()) && (
        <article>
          {showTitle && <PageHead title={p.title} intro={!blocks.length && p.updatedAt ? `Updated ${fmtDate(p.updatedAt, { month: 'long', day: 'numeric', year: 'numeric' })}` : undefined} />}
          <div className="shell max-w-3xl py-12 sm:py-16">
            {p.content?.trim() && <div className="prose-site" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.content).html }} />}
          </div>
        </article>
      )}
      <Blocks blocks={blocks} shape={shapeFor(p.slug)} chapter={p.slug === 'about' ? '/about' : undefined} />
      {!blocks.length && <div className="pb-16" />}
    </>
  );
}
