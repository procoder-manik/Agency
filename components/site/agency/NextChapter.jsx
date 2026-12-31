import { getSettings, getSystemPage, getPage } from '@/lib/data';
import { caseStudiesOn } from '@/lib/features';
import { pageLive } from '@/lib/system-pages';
import { ChapterLine } from './ChapterLine';

/* The site read as one story: every main page ends with the next step of it. */
const CHAPTERS = [
  { path: '/services', name: 'What a brand needs', line: 'See what we can do for you' },
  { path: '/portfolio', name: 'What we built', line: 'See it on real websites' },
  { path: '/case-studies', name: 'What it changed', line: 'Read what changed for them' },
  { path: '/pricing', name: 'What it costs', line: 'See what it costs' },
  { path: '/about', name: 'Who does it', line: 'Meet the people who do it' },
  { path: '/contact', name: 'Your turn', line: 'Tell us about your business' },
];

export default async function NextChapter({ from }) {
  const [site, work, cases, prices, about] = await Promise.all([getSettings('site'), getSystemPage('portfolio'), getSystemPage('caseStudies'), getSystemPage('pricing'), getPage('about')]);
  const open = { '/portfolio': pageLive(work), '/case-studies': caseStudiesOn(site) && pageLive(cases), '/pricing': pageLive(prices), '/about': Boolean(about) };
  return <ChapterLine from={from} chapters={CHAPTERS.filter((c) => open[c.path] !== false)} />;
}
