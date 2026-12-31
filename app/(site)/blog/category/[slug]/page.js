import { notFound } from 'next/navigation';
import { seoMeta, fillText } from '@/lib/seo';
import { getPosts, getCategories, getSettings } from '@/lib/data';
import BlogIndex from '@/components/site/BlogIndex';
import JsonLd from '@/components/site/JsonLd';
import { buildGraph, crumbs } from '@/lib/schema';

export const dynamic = 'force-static';
export const revalidate = 600;

export async function generateMetadata(props) {
  const params = await props.params;
  const [cats, seo] = await Promise.all([getCategories(), getSettings('seo')]);
  const c = cats.find((x) => x.slug === params.slug);
  return c ? seoMeta({ ...c, seoNoindex: c.seoNoindex || seo.defaults?.noindexCategories }, { title: `${c.name}: articles for business owners`, description: fillText(c.description, 'Short articles for business owners, written by the people who do the work.', 'Many can be read in English and in Bangla.'), path: `/blog/category/${c.slug}`, ogKind: 'post', ogSub: c.name }) : {};
}

export default async function CategoryPage(props) {
  const params = await props.params;
  const [cats, posts, updates, site] = await Promise.all([getCategories(), getPosts({ category: params.slug }), getPosts({ kind: 'update', limit: 8 }), getSettings('site')]);
  const c = cats.find((x) => x.slug === params.slug);
  if (!c) notFound();
  return (
    <>
      <JsonLd item={c} data={buildGraph(site, [crumbs([['Home', '/'], ['Blog', '/blog'], [c.name, `/blog/category/${c.slug}`]])])} />
      <BlogIndex posts={posts} updates={updates} cats={cats} active={c.slug} title={c.name} intro={c.description} />
    </>
  );
}
