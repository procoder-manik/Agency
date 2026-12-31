import { cn } from '@/lib/utils';
import { cardShot, cardSet, CARD_SIZES, sized } from '@/lib/img';

/* The frame of every picture card. Its top corner breaks into squares, the way the N in the logo does.
   src: the picture. site: a full-page screenshot, so the card shows its top and, under the mouse, the squares turn over
   and show the rest of the page (story/tiles.js). children: drawn art in place of a picture. */
export default function PxFrame({ src, site, alt = '', aspect = 'aspect-[16/11]', eager = false, width = 880, className, children }) {
  const url = src && (site ? cardShot(src) : sized(src, width));
  return (
    <div className={cn('px-frame', className)}>
      <div className={cn('px-in', aspect)} data-tiles={url && !children ? (site ? sized(src, 1000) : '') : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {children || (url && <img src={url} srcSet={site ? cardSet(src) : undefined} sizes={site ? CARD_SIZES : undefined} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />)}
      </div>
    </div>
  );
}

/* The little square with an arrow that every card ends with. */
export function Go({ children }) {
  return <span className="px-go" aria-hidden="true">{children || <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"><path d="M5 12h13M12.5 6l6 6-6 6" /></svg>}</span>;
}
