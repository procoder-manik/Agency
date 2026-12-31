import Link from '@/components/site/QuickLink';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getKnowledge, getSettings } from '@/lib/data';
import { seoMeta } from '@/lib/seo';
import { buildGraph, crumbs, faqNode } from '@/lib/schema';
import { buildHelp, snippet, indexable } from '@/lib/help';
import { renderMarkdown } from '@/lib/markdown';
import { siteUrl } from '@/lib/utils';
import JsonLd from '@/components/site/JsonLd';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import HelpSearch from '@/components/site/HelpSearch';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata(props) {
  const { slug } = await props.params;
  const a = buildHelp(await getKnowledge()).bySlug[slug];
  if (!a) return {};
  return seoMeta(indexable(a) ? {} : { seoNoindex: true }, { title: a.question, description: snippet(a.answer, 158), path: `/help/${slug}`, type: 'article' , ogKind: 'page' });
}

export default async function HelpArticle(props) {
  const { slug } = await props.params;
  const [all, site] = await Promise.all([getKnowledge(), getSettings('site')]);
  const { articles, topics, bySlug } = buildHelp(all);
  const a = bySlug[slug]; if (!a) notFound();
  const topic = topics.find((t) => t.slug === a.topicSlug);
  const related = (topic?.articles || []).filter((x) => x.slug !== a.slug).slice(0, 4);
  const index = articles.map((x) => ({ slug: x.slug, question: x.question, answer: x.answer, snippet: snippet(x.answer), topic: x.topic, keywords: x.keywords }));
  const body = a.body?.trim() ? renderMarkdown(a.body).html : '';
  return (
    <>
      <JsonLd builtin="help" data={buildGraph(site, [crumbs([['Home', '/'], ['Help center', '/help'], [a.topic, `/help/topic/${a.topicSlug}`], [a.question, `/help/${a.slug}`]]), faqNode([{ q: a.question, a: a.answer }]), { '@type': 'WebPage', name: a.question, url: `${siteUrl()}/help/${a.slug}`, inLanguage: 'en' }])} />
      <article>
        <PageHead title={a.question} crumbs={[['Home', '/'], ['Help center', '/help'], [a.topic, `/help/topic/${a.topicSlug}`], ['This answer', `/help/${a.slug}`]]} />
        <div className="shell max-w-3xl py-14 sm:py-20">
          {a.answer.split(/\n{2,}/).map((p, i) => <p key={i} className="text-[1.25rem] leading-[1.65] text-ink [&:not(:first-child)]:mt-5">{p}</p>)}
          {body && <div className="prose-site prose-lg mt-10" dangerouslySetInnerHTML={{ __html: body }} />}
          {related.length > 0 && (<>
            <h2 className="h-part mt-16">More in {a.topic}</h2>
            <ul className="bst-list !max-w-none">{related.map((x) => <li key={x.slug}><Link href={`/help/${x.slug}`}><span>{x.question}</span><ArrowRight size={18} className="ml-auto" aria-hidden="true" /></Link></li>)}</ul>
          </>)}
          <div className="mt-14"><h2 className="mb-4 text-[1.25rem] font-medium text-ink">Search the Help center</h2><HelpSearch index={index} size="sm" /></div>
        </div>
      </article>
      <ClosingBand heading="Still not sure?" text="Tell us about your project. We reply within one working day." label="Ask us" second={{ label: 'See the prices', href: '/pricing' }} />
    </>
  );
}
