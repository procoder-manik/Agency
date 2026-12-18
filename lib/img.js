/* Uploads live on Cloudinary at full size (some screenshots are several megabytes). This asks Cloudinary for a copy
   in a modern format, compressed and no wider than needed. Other addresses, and ones already resized, pass through. */
export function sized(src, width = 800) {
  if (typeof src !== 'string') return src;
  return src.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, (m, base, v) => `${base}f_auto,q_auto:eco,c_limit,w_${width}/${v}`);
}

/* The top of a full-page screenshot, cut to an exact size, so a tall picture is never downloaded whole for a small tile. */
export function cropped(src, width, height) {
  if (typeof src !== 'string') return src;
  if (/^\/work-shots\/[\w-]+\.webp$/.test(src)) return src.replace('.webp', '-top.webp'); // our own pictures come with a ready-cut top
  return src.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, (m, base, v) => `${base}f_auto,q_auto:eco,c_fill,g_north,w_${width},h_${height}/${v}`);
}
