import Link from '@/components/site/QuickLink';
import { cn } from '@/lib/utils';
import { cardShot, sized } from '@/lib/img';
import ScrollShot from '../ScrollShot';
import PixelField from './PixelField';

/* The way back, above a title. items: [[label, path], ...], the last one is this page. */
export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>{items.map(([label, to], i) => <li key={to}>{i === items.length - 1 ? <span aria-current="page">{label}</span> : <Link href={to}>{label}</Link>}</li>)}</ol>
    </nav>
  );
}

/* Short facts between thin lines. items: [[name, value], ...]; big: numbers that carry the page. */
export function Facts({ items, big, className }) {
  if (!items.length) return null;
  return <dl className={cn('facts', big && 'facts-big', className)} style={{ '--n': items.length === 5 || items.length === 6 ? 3 : Math.min(items.length, 4) }}>{items.map(([k, v, from], i) => <div key={i}><dt>{k}</dt><dd>{v}{from && <small>from {from}</small>}</dd></div>)}</dl>;
}

/* One part of a story: its title stays on the left while the text on the right goes by. */
export function StoryRow({ id, title, intro, children, className }) {
  return (
    <section id={id} className={cn('story-row', className)}>
      <div className="story-side"><h2 className="h-part">{title}</h2>{intro && <p className="mt-4 text-[1.1rem] leading-relaxed text-muted">{intro}</p>}</div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/* Points between thin lines. items: [{ title, body }]; steps: numbered, one after the other. */
export function Points({ items, steps }) {
  const L = steps ? 'ol' : 'ul';
  return <L className={steps ? 'steps' : 'points'}>{items.map((x, i) => <li key={i}>{x.title && <h3>{x.title}</h3>}{x.body && <p>{x.body}</p>}</li>)}</L>;
}

/* A client's whole page in one large frame. Under the mouse its squares turn over (story/tiles.js); on a phone a tap scrolls it. */
export function SiteShot({ src, alt }) {
  return (
    <div className="px-frame px-big">
      <div className="px-in" data-tiles={sized(src, 1000)}><ScrollShot src={src} cover={cardShot(src)} alt={alt} chrome={false} width={1400} aspect="aspect-[4/3] sm:aspect-[16/9]" speed={260} eager className="!rounded-none !border-0" /></div>
    </div>
  );
}

/* The last panel of a page that asks its question right here: a sentence and a form. */
export function AskPanel({ heading, text, children }) {
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-base text-body">
      <PixelField density={0.4} />
      <div className="shell relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div><h2 className="h-section max-w-[14ch]">{heading}</h2>{text && <p className="mt-6 max-w-xl text-xl leading-relaxed">{text}</p>}</div>
        <div>{children}</div>
      </div>
    </section>
  );
}
