/* Uploads live on Cloudinary at full size (some screenshots are several megabytes). This asks Cloudinary for a copy
   in a modern format, compressed and no wider than needed. Other addresses, and ones already resized, pass through. */
export function sized(src, width = 800) {
  if (typeof src !== 'string') return src;
  return src.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, (m, base, v) => `${base}f_auto,q_auto:eco,c_limit,w_${width}/${v}`);
}

/* Width and height of our own pictures, so a page keeps their place before they arrive. */
const OWN = { '/brand/about.svg': [800, 1000], '/brand/og.png': [1200, 630] };
export const dims = (src) => (OWN[src] ? { width: OWN[src][0], height: OWN[src][1] } : {});

/* The picture of a card: the top of a site at 880 x 770, sharp on phones and in the widest column, about 40 KB. */
export function cardShot(src) {
  if (typeof src !== 'string') return src;
  if (/^\/work-shots\/[\w-]+\.webp$/.test(src)) return src.replace(/(-top|-card)?\.webp$/, '-card.webp');
  return cropped(src, 880, 770);
}

/* The same picture in a smaller copy for phones. Our own pictures (/work-shots) have one size. */
export const cardSet = (src) => (/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\//.test(src || '') ? `${cropped(src, 680, 595)} 680w, ${cardShot(src)} 880w` : undefined);
export const CARD_SIZES = '(min-width: 640px) 52vw, 92vw';

/* Client sites for the 3D browser window at the top of a page. The first one is also on its still picture (public/cubes/browser.webp). */
export const headShots = (projects = []) => [...projects.filter((p) => p.slug === 'jslaw'), ...projects.filter((p) => p.slug !== 'jslaw' && p.scrollImage)].filter((p) => p.scrollImage).slice(0, 4).map((p) => ({ src: cardShot(p.scrollImage) }));

/* The top of a full-page screenshot, cut to an exact size, so a tall picture is never downloaded whole for a small tile. */
export function cropped(src, width, height) {
  if (typeof src !== 'string') return src;
  if (/^\/work-shots\/[\w-]+\.webp$/.test(src)) return src.replace('.webp', '-top.webp'); // our own pictures come with a ready-cut top
  return src.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, (m, base, v) => `${base}f_auto,q_auto:eco,c_fill,g_north,w_${width},h_${height}/${v}`);
}
