/* Reads one home page and answers questions an owner would ask. Pure: takes the HTML, returns the checks. */
const strip = (h) => h.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ');
const attr = (tag, name) => new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag)?.slice(1).find((x) => x !== undefined) ?? '';
const metaOf = (html, key) => { for (const t of html.match(/<meta\b[^>]*>/gi) || []) if ([attr(t, 'name'), attr(t, 'property')].some((x) => x.toLowerCase() === key)) return attr(t, 'content').trim(); return ''; };

export function checkPage({ html, url, ms }) {
  const body = strip(html); const u = new URL(url);
  const title = (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] || '').replace(/&(#\d+|#x[\da-f]+|\w+);/gi, '-').replace(/\s+/g, ' ').trim();
  const desc = metaOf(html, 'description').replace(/&(#\d+|#x[\da-f]+|\w+);/gi, '-'); const h1 = (body.match(/<h1\b/gi) || []).length;
  const imgs = body.match(/<img\b[^>]*>/gi) || []; const noAlt = imgs.filter((t) => !/\balt(\s|=|\/|>)/i.test(t)).length;
  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
  const secs = Math.max(0.1, ms / 1000).toFixed(1);
  const c = (id, ok, good, bad, text) => ({ id, ok: Boolean(ok), title: ok ? good : bad, text: ok ? '' : text });
  return [
    c('https', u.protocol === 'https:', 'The connection is secure', 'The connection is not secure', 'Browsers show a warning before your page. A free certificate fixes it.'),
    c('speed', ms < 1500, `The server answers in ${secs} seconds`, `The server takes ${secs} seconds to answer`, 'Nothing can appear on screen before that. Hosting or caching is the usual cause.'),
    c('mobile', /width\s*=\s*device-width/i.test(metaOf(html, 'viewport')), 'The page is set up for phones', 'The page is not set up for phones', 'Phones will show a shrunken desktop page. Most local visitors are on one.'),
    c('title', title.length >= 15 && title.length <= 65, 'The title fits in Google', title ? `The title is too ${title.length < 15 ? 'short' : 'long'} for Google` : 'The page has no title', 'This is the blue line people click. Aim for 15 to 65 characters with what you do and where.'),
    c('desc', desc.length >= 70 && desc.length <= 170, 'The description suits a search result', desc ? `The description is too ${desc.length < 70 ? 'short' : 'long'}` : 'There is no description', 'Without a good one, Google picks a sentence for you. Write one or two, 70 to 160 characters.'),
    c('index', !/noindex/i.test(metaOf(html, 'robots')), 'Google may list the page', 'The page asks Google to stay away', 'A "noindex" setting is on. It is often left over from building the site.'),
    c('h1', h1 === 1, 'One clear main heading', h1 ? `${h1} main headings compete` : 'There is no main heading', 'One main heading tells visitors and search engines what the page is about.'),
    c('words', words >= 150, 'Enough text to understand the business', 'Very little readable text', 'We found only a few words. If the text is inside pictures or loads late, search engines may miss it.'),
    c('contact', /href\s*=\s*["']?(tel:|mailto:|https?:\/\/(wa\.me|api\.whatsapp))/i.test(body), 'One tap to call or write', 'No phone or email link to tap', 'On a phone, people should be able to call or write with one tap.'),
    c('alt', !noAlt, 'Pictures are described', `${noAlt} of ${imgs.length} pictures have no description`, 'Descriptions help people who use a screen reader, and help pictures show up in search.'),
    c('schema', /application\/ld\+json/i.test(html), 'Business details are readable by machines', 'No structured business details', 'A small block of data tells Google and AI assistants your name, area and services.'),
    c('share', metaOf(html, 'og:image'), 'A picture shows when the link is shared', 'No picture when the link is shared', 'Links sent on WhatsApp or Facebook look empty. One picture fixes it everywhere.'),
  ];
}
