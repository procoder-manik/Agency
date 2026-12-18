import { Anek_Bangla } from 'next/font/google';
import { seoMeta } from '@/lib/seo';
import { getPost, getPosts } from '@/lib/data';
import PostView, { hasBangla, postLanguages } from '@/components/site/PostView';

/* The Bangla version of an article. The font is loaded on these pages only. */
const bangla = Anek_Bangla({ subsets: ['bengali', 'latin'], display: 'swap', variable: '--font-bn' });

export const dynamic = 'force-static';
export const revalidate = 600;
export const dynamicParams = true;
export async function generateStaticParams() { return (await getPosts()).filter(hasBangla).map((x) => ({ slug: x.slug })); }

export async function generateMetadata(props) {
  const p = await getPost((await props.params).slug);
  if (!hasBangla(p)) return {};
  // The English SEO title, description and canonical belong to the English page.
  const own = { slug: p.slug, seoImage: p.seoImage, seoNoindex: p.seoNoindex, robots: p.robots, twitterCard: p.twitterCard };
  const m = seoMeta(own, { title: p.bn.title, description: p.bn.excerpt, image: p.cover, path: `/blog/${p.slug}/bn`, type: 'article', ogKind: 'post', ogSub: p.title });
  m.openGraph.publishedTime = p.publishedAt; m.openGraph.locale = 'bn_BD';
  m.alternates = { ...m.alternates, languages: postLanguages(p) };
  return m;
}

export default async function BanglaPostPage(props) {
  return <div className={bangla.variable}><PostView slug={(await props.params).slug} lang="bn" /></div>;
}
