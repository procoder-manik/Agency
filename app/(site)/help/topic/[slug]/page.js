import Link from '@/components/site/QuickLink';
import { notFound } from 'next/navigation';
import { getKnowledge, getSettings } from '@/lib/data';
import { seoMeta, fillText, fitTitle } from '@/lib/seo';
import { buildGraph, crumbs } from '@/lib/schema';
import { buildHelp, snippet } from '@/lib/help';
import { siteUrl, inSentence } from '@/lib/utils';
import JsonLd from '@/components/site/JsonLd';
import PageHead from '@/components/site/agency/PageHead';
import ClosingBand from '@/components/site/agency/ClosingBand';
import { Go } from '@/components/site/agency/PxFrame';
import HelpSearch from '@/components/site/HelpSearch';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata(props) {
  const { slug } = await props.params;
  const t = buildHelp(await getKnowledge()).topics.find((x) => x.slug === slug);
  if (!t) return {};
  return seoMeta({}, { title: fitTitle(`${t.name}: Help center`), description: fillText(snippet(`Answers about ${inSentence(t.name)}. ${t.articles.slice(0, 3).map((a) => a.question).join(' ')}`, 155), 'Short answers from the people who do the work.', 'Prices, timelines and support included.'), path: `/help/topic/${slug}` , ogKind: 'page' });
}

export default async function HelpTopic(props) {
  const { slug } = await props.params;
  const [all, site] = await Promise.all([getKnowledge(), getSettings('site')]);
  const { topics, articles } = buildHelp(all);
  const t = topics.find((x) => x.slug === slug); if (!t) notFound();
  const index = articles.map((a) => ({ slug: a.slug, question: a.question, answer: a.answer, snippet: snippet(a.answer), topic: a.topic, keywords: a.keywords }));
  return (
    <>
      <JsonLd builtin="help" data={buildGraph(site, [crumbs([['Home', '/'], ['Help center', '/help'], [t.name, `/help/topic/${t.slug}`]]), { '@type': 'CollectionPage', name: `${t.name}: Help center`, url: `${siteUrl()}/help/topic/${t.slug}` }])} />
      <PageHead title={t.name} intro={`${t.articles.length} answer${t.articles.length === 1 ? '' : 's'} in this topic.`} crumbs={[['Home', '/'], ['Help center', '/help'], [t.name, `/help/topic/${t.slug}`]]} />
      <section className="shell max-w-5xl py-14 sm:py-20">
        <HelpSearch index={index} size="sm" />
        <h2 className="sr-only">Answers</h2>
        <div className="mt-10 grid gap-x-8 sm:grid-cols-2">
          {t.articles.map((a) => <div key={a.slug} className="row-card group"><div className="min-w-0"><h3 className="pic-name"><Link href={`/help/${a.slug}`} className="pic-link">{a.question}</Link></h3><p className="pic-text">{snippet(a.answer, 170)}</p></div><Go /></div>)}
        </div>
      </section>
      <ClosingBand heading="Did not find your answer?" text="Ask the chat or send a message. We reply within one working day." label="Ask us" second={{ label: 'All topics', href: '/help' }} />
    </>
  );
}
