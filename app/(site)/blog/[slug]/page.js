import { seoMeta } from '@/lib/seo';
import { getPost, getPosts } from '@/lib/data';
import PostView, { postLanguages } from '@/components/site/PostView';

export const dynamic = 'force-static'; // the 404 page reads headers(); without this a build with an empty database makes every page here answer 500
export const revalidate = 600;
export const dynamicParams = true;
export async function generateStaticParams() { return (await getPosts()).map((x) => ({ slug: x.slug })); }

export async function generateMetadata(props) {
  const p = await getPost((await props.params).slug);
  if (!p) return {};
  const m = seoMeta(p, { title: p.title, description: p.excerpt, image: p.cover, path: `/blog/${p.slug}`, type: 'article', ogKind: 'post' });
  m.openGraph.publishedTime = p.publishedAt;
  if (postLanguages(p)) m.alternates = { ...m.alternates, languages: postLanguages(p) };
  return m;
}

export default async function PostPage(props) {
  return <PostView slug={(await props.params).slug} />;
}
