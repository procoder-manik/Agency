import Link from '@/components/site/QuickLink';
import { Go } from './PxFrame';

export function ChapterLine({ from, chapters }) {
  const i = chapters.findIndex((c) => c.path === from); const next = chapters[i + 1] || chapters[0];
  return (
    <nav className="next-chapter" aria-label="The next part of the story">
      <div className="shell">
        <ol>{chapters.map((c, k) => <li key={c.path}><Link href={c.path} aria-current={k === i ? 'page' : undefined} className={k <= i ? 'is-past' : k === i + 1 ? 'is-next' : ''}><i aria-hidden="true" />{c.name}</Link></li>)}</ol>
        <Link href={next.path} className="next-line group"><span>{next.line}</span><Go /></Link>
      </div>
    </nav>
  );
}
