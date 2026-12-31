/* Built-in pages (home, portfolio, blog...) shown in Admin > Pages next to your own pages.
   Each one is made of "parts": the sections the code renders. In the Pages editor you can reorder,
   hide or remove parts, change their heading and intro, and add normal page sections between them.
   A part is saved as a block { type: 'core', part: '<id>', heading?, text?, ... }.
   Shared by the admin (browser) and the server. */

const intro = (heading, text) => [
  { name: 'heading', label: 'Heading', type: 'text', placeholder: heading, info: 'Empty uses the built-in text shown in grey.' },
  { name: 'text', label: 'Intro', type: 'textarea', placeholder: text, info: 'Empty uses the built-in text shown in grey.' },
];
const cta = (heading, label, href) => [
  { name: 'heading', label: 'Heading', type: 'text', placeholder: heading },
  { name: 'label', label: 'Button text', type: 'text', half: true, placeholder: label },
  { name: 'href', label: 'Button link', type: 'text', half: true, placeholder: href },
];
const HOME = '/admin/settings/home';

export const SYSTEM_PAGES = [
  { key: 'home', title: 'Home', path: '/', slug: 'home', locked: true, editHref: HOME, editLabel: 'Home page texts', parts: [
    { id: 'hero', label: 'Hero and brand story', desc: 'Headline and buttons, then the 3D story: what a brand needs step by step, with your services', editHref: HOME },
    { id: 'brandPlan', label: 'Where is your brand today?', desc: 'Visitors tick what they have and see the next step with its services. Plans arrive in Messages', editHref: '/admin/messages', added: true, fields: intro('Where is your brand today?', 'Tick what is already there. The first gap is the place to start.') },
    { id: 'wall', label: 'Wall of sites', desc: 'Three moving rows of client sites. New projects join by themselves', editHref: HOME, flag: 'wall', added: true },
    { id: 'work', label: 'Work', desc: 'Featured projects with hover scroll', editHref: HOME, flag: 'work', fields: [{ name: 'cardLook', label: 'Card design', type: 'segmented', half: true, options: [{ value: 'plain', label: 'Simple' }, { value: 'card', label: 'Card' }], info: 'Simple: the screenshot with the name, button and tags under it, no panel. Card: everything inside a tinted panel. Empty uses Simple.' }] },
    { id: 'journey', label: 'Story of one enquiry', desc: 'From a search at night to a booked job in the morning', editHref: HOME, flag: 'journey', added: true },
    { id: 'missedCalls', label: 'Missed calls calculator', desc: 'Three sliders that show what unanswered calls cost', editHref: '/admin/pages', added: true, fields: intro('What do missed calls cost you?', 'Move the three sliders to match your week.') },
    { id: 'services', label: 'Services', desc: 'Service cards in groups', editHref: HOME, flag: 'services' },
    { id: 'process', label: 'Process', desc: 'A website coming together while the visitor scrolls', editHref: HOME, flag: 'process' },
    { id: 'pricing', label: 'Pricing', desc: 'What do you need, with the matching packages', editHref: '/admin/packages', flag: 'pricing' },
    { id: 'caseStudies', label: 'Case studies', desc: 'Featured case studies (needs the feature on)', editHref: HOME, flag: 'caseStudies' },
    { id: 'about', label: 'About', desc: 'Photo, story and quote', editHref: HOME, flag: 'about' },
    { id: 'clientMap', label: 'Client map', desc: 'Every project with a City, on a map. New projects join by themselves', editHref: '/admin/projects', added: true, fields: intro('From Vancouver to the Florida coast', 'Most of our work happens by video call and shared notes. These are some of the places it went live.') },
    { id: 'styleStudio', label: 'Pick your style', desc: 'Visitors choose a type, mood and colour and see a first page. Requests arrive in Messages', editHref: '/admin/messages', added: true, fields: intro('Show us your taste', 'Four choices, and a first page appears. It is a sketch, but it tells us more than a long email.') },
    { id: 'concepts', label: 'Concept designs', desc: 'Six design studies for made-up businesses, marked as concepts', editHref: '/admin/pages', added: true, fields: intro('Six ideas nobody asked for', 'Concept designs for businesses we made up, to try things a real brief rarely allows. Every one of them works, so open it and play.') },
    { id: 'platforms', label: 'Platforms', desc: 'The tools strip in large letters', editHref: HOME, flag: 'platforms', added: true },
    { id: 'testimonials', label: 'Testimonials', desc: 'Client quotes and logos', editHref: HOME, flag: 'testimonials' },
    { id: 'apps', label: 'Products', desc: 'Featured products', editHref: HOME, flag: 'apps' },
    { id: 'blog', label: 'Blog', desc: 'Latest posts and daily updates', editHref: HOME, flag: 'blog' },
    { id: 'faq', label: 'FAQ', desc: 'Questions and answers', editHref: HOME, flag: 'faq' },
    { id: 'cta', label: 'Contact banner', desc: 'The closing call to action', editHref: HOME },
  ] },
  { key: 'portfolio', aliases: ['/#work'], title: 'Portfolio', path: '/portfolio', slug: 'portfolio', editHref: '/admin/projects', editLabel: 'Projects', parts: [
    { id: 'intro', label: 'Page heading', desc: 'Heading and intro at the top', fields: intro('Selected work', '{count} sites across law, healthcare, agencies, retail and more. Hover any screenshot to scroll the whole page.') },
    { id: 'grid', label: 'Projects grid', desc: 'All published projects with filters', editHref: '/admin/projects', fields: [{ name: 'cardLook', label: 'Card design', type: 'segmented', half: true, options: [{ value: 'plain', label: 'Simple' }, { value: 'card', label: 'Card' }], info: 'Simple: the screenshot with the name, button and tags under it, no panel. Card: everything inside a tinted panel. Empty uses Simple.' }, { name: 'perPage', label: 'Show at first', type: 'number', half: true, placeholder: '12', info: 'How many show before the Load more button. Empty uses 12.' }] },
    { id: 'map', label: 'Client map', desc: 'Every project with a City, on a map', editHref: '/admin/projects', fields: intro('Where they all are', 'Point at a square to see whose site it is.'), added: true },
    { id: 'cases', label: 'Case studies', desc: 'Three case studies behind the pictures', editHref: '/admin/case-studies', fields: intro('The story behind a few of them', 'What was wrong, what we built and what changed.'), added: true },
    { id: 'cta', label: 'Call to action', desc: 'Closing banner', fields: cta('Yours could be next on this page', 'Start a project', '/contact'), added: true },
  ] },
  { key: 'caseStudies', aliases: ['/#case-studies'], title: 'Case studies', path: '/case-studies', slug: 'case-studies', editHref: '/admin/case-studies', editLabel: 'Case studies', parts: [
    { id: 'intro', label: 'Page heading', desc: 'Heading and intro at the top', fields: intro('Case studies', 'From Home page texts > Case studies') },
    { id: 'list', label: 'Case study cards', desc: 'All stories with a filter by kind of business', editHref: '/admin/case-studies' },
    { id: 'honest', label: 'About our numbers', desc: 'What we count and what we leave out', fields: intro('Numbers you can check yourself', ''), added: true },
    { id: 'cta', label: 'Call to action', desc: 'Blue banner with a button', fields: cta('Want results like these for your business?', 'Start a project', '/contact') },
  ] },
  { key: 'serviceAreas', aliases: ['/#service-areas'], title: 'Service areas', path: '/service-areas', slug: 'service-areas', editHref: '/admin/service-areas', editLabel: 'Service areas', parts: [
    { id: 'intro', label: 'Page heading', desc: 'Heading and intro at the top', fields: intro('Your street, your trade', 'Pick a place to see the services we offer there and the sites we have built for businesses in that area.') },
    { id: 'areas', label: 'Places and their pages', desc: 'The map, every place with its pages, and the trades', editHref: '/admin/area-categories' },
    { id: 'cta', label: 'Call to action', desc: 'Banner with a button', fields: cta('Not seeing your place or niche?', 'Tell us about your business', '/contact') },
  ] },
  { key: 'blog', aliases: ['/#blog'], title: 'Blog', path: '/blog', slug: 'blog', editHref: '/admin/posts', editLabel: 'Blog posts', parts: [
    { id: 'intro', label: 'Page heading and categories', desc: 'Heading, intro and category buttons', fields: intro('Blog', 'From Home page texts > Blog') },
    { id: 'posts', label: 'Posts and sidebar', desc: 'Featured post, all posts, daily updates and a contact box', editHref: '/admin/posts' },
    { id: 'cta', label: 'Call to action', desc: 'Closing banner', fields: cta('Reading about it is the easy part', 'Let us do it for you', '/contact'), added: true },
  ] },
  { key: 'pricing', aliases: ['/#pricing'], title: 'Pricing', path: '/pricing', slug: 'pricing', editHref: '/admin/packages', editLabel: 'Packages', parts: [
    { id: 'intro', label: 'Page heading', desc: 'Heading, intro, payment methods and jump links', fields: intro('Packages and pricing', 'From Home page texts > Pricing') },
    { id: 'finder', label: 'Price board', desc: 'Pick a service, see its packages side by side', editHref: '/admin/packages', fields: intro('Pick a service, see the price', 'Every package, side by side.'), added: true },
    { id: 'compare', label: 'What makes the price', desc: 'Four kinds of website side by side, and the costs that are not ours', fields: intro('Why one site costs $199 and another $6,000', 'Same team, same care. What changes is how much of it has never been made before.'), added: true },
    { id: 'builder', label: 'Build your own plan', desc: 'Visitors tick what they want and see the bill. Plans arrive in Messages', editHref: '/admin/messages', fields: intro('Put your own plan together', 'Tick what you need and watch the bill.'), added: true },
    { id: 'packages', label: 'Packages', desc: 'One block per service with its packages', editHref: '/admin/packages' },
    { id: 'included', label: 'In every price', desc: 'What comes with every package', fields: intro('In every price, big or small', ''), added: true },
    { id: 'help', label: 'Questions and booking', desc: 'Book a call box and the FAQ', fields: intro('Not sure which one fits?', 'Book a free 30-minute call. You get a scope and an exact number either way.') },
  ] },
  { key: 'contact', aliases: ['/#contact'], title: 'Contact', path: '/contact', slug: 'contact', editHref: '/admin/settings/site', editLabel: 'Contact details', parts: [
    { id: 'main', label: 'Booking calendar, form and contact details', desc: 'Heading, your Calendly calendar, the message form and ways to reach you', fields: intro('Say hello to a real person', 'Pick a time, write to us or just call.') },
    { id: 'next', label: 'After you press send', desc: 'Four steps and what is handy to have ready', fields: intro('After you press send', ''), added: true },
    { id: 'where', label: 'Where we are', desc: 'The globe with your place, languages and reply time', editHref: '/admin/settings/site', fields: intro('Your town is close enough', 'We work remotely, and plan calls in your working hours.'), added: true },
    { id: 'started', label: 'Three projects', desc: 'The first three featured projects', editHref: '/admin/projects', fields: intro('These began with a message too', ''), added: true },
    { id: 'faq', label: 'Questions', desc: 'Five questions people ask before they write', fields: intro('Before you write', ''), added: true },
  ] },
  { key: 'apps', aliases: ['/#apps'], title: 'Products', path: '/apps', slug: 'apps', editHref: '/admin/apps', editLabel: 'Products', parts: [
    { id: 'intro', label: 'Page heading', desc: 'Heading and intro', fields: intro('Products', 'From Home page texts > Products') },
    { id: 'list', label: 'Product cards', desc: 'All published products', editHref: '/admin/apps' },
    { id: 'cta', label: 'Call to action', desc: 'Closing banner', fields: cta('Have a product in mind? We build those too', 'Tell us the idea', '/contact'), added: true },
  ] },
  { key: 'faq', aliases: ['/#faq'], title: 'FAQ', path: '/faq', slug: 'faq', editHref: '/admin/knowledge', editLabel: 'Taught answers', parts: [
    { id: 'main', label: 'Questions and search', desc: 'Heading, intro, search and answers grouped by service', fields: intro('Frequently asked questions', 'Straight answers about every service, from price and timelines to payment and support. Cannot find yours? Ask the chat or send a message.') },
    { id: 'cta', label: 'Still have a question', desc: 'Box with Help center and contact buttons', fields: cta('Still have a question?', 'Ask us', '/contact') },
  ] },
  { key: 'help', title: 'Help center', path: '/help', slug: 'help', editHref: '/admin/knowledge', editLabel: 'Taught answers', parts: [
    { id: 'search', label: 'Heading and search', desc: 'Heading, intro and the search box', fields: intro('How can we help?', 'Answers about every service, from price and timelines to billing and support. {count} answers and counting.') },
    { id: 'topics', label: 'Topics and popular questions', desc: 'Topic cards and the most asked questions', editHref: '/admin/knowledge' },
    { id: 'cta', label: 'Did not find your answer', desc: 'Box with FAQ and contact buttons', fields: cta('Did not find your answer?', 'Ask us', '/contact') },
  ] },
];

export const SYSTEM_BY_KEY = Object.fromEntries(SYSTEM_PAGES.map((p) => [p.key, p]));
export const systemDef = (key) => SYSTEM_BY_KEY[key] || null;
export const partDef = (key, id) => systemDef(key)?.parts.find((p) => p.id === id) || null;

/* The public address of any page (built-in or your own). */
export const pagePath = (d = {}) => (d.builtin && SYSTEM_BY_KEY[d.builtin] ? SYSTEM_BY_KEY[d.builtin].path : `/${d.slug || ''}`);

/* The starting layout of a built-in page: every part in order. Home follows the old "Visible sections" switches. */
export function defaultBlocks(key, home) {
  const def = systemDef(key); if (!def) return [];
  return def.parts.map((p) => ({ type: 'core', part: p.id, ...(p.flag && home?.sections && home.sections[p.flag] === false ? { hidden: true } : {}) }));
}

/* Adds parts that arrived with an update (added: true) to a layout saved before it, each after the part it follows by default.
   Returns null when nothing is missing. Runs once, so a part removed later stays removed. only: add just these parts. */
export function withNewParts(key, blocks, only) {
  const parts = systemDef(key)?.parts || []; const out = [...(blocks || [])]; let changed = false;
  if (!out.length) return null;
  parts.forEach((p, i) => {
    if (!p.added || (only && !only.includes(p.id)) || out.some((b) => b?.type === 'core' && b.part === p.id)) return;
    const prev = parts.slice(0, i).reverse().map((x) => out.findIndex((b) => b?.type === 'core' && b.part === x.id)).find((n) => n >= 0);
    out.splice(prev === undefined ? out.length : prev + 1, 0, { type: 'core', part: p.id }); changed = true;
  });
  return changed ? out : null;
}

/* Puts a saved home page in the order that tells the story. A layout whose own sections were moved around by hand is left as it is (null).
   Sections made in the editor stay behind the part they followed. */
const BEFORE = ['hero', 'services', 'work', 'about', 'process', 'pricing', 'caseStudies', 'testimonials', 'apps', 'blog', 'faq', 'cta'];
export function storyOrder(blocks = []) {
  const core = blocks.filter((b) => b?.type === 'core').map((b) => b.part); const own = core.filter((p) => BEFORE.includes(p));
  if (!core.length || own.join() !== BEFORE.filter((p) => own.includes(p)).join()) return null;
  const order = systemDef('home').parts.map((p) => p.id); const packs = []; const top = [];
  blocks.forEach((b) => { if (b?.type === 'core') packs.push([b]); else (packs[packs.length - 1] || top).push(b); });
  const at = (p) => { const i = order.indexOf(p[0].part); return i < 0 ? 99 : i; };
  return [...top, ...packs.map((p, i) => [p, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).flatMap((x) => x[0])];
}

/* The layout to render: the saved one, or the starting layout when the page has not been saved yet. */
export const layoutOf = (key, doc, home) => (Array.isArray(doc?.blocks) && doc.blocks.length ? doc.blocks : defaultBlocks(key, home));

/* A built-in page is live unless it was switched off (Home can never be switched off). */
export const pageLive = (doc) => !doc || doc.builtin === 'home' || (doc.published !== false && !doc.trashedAt);

/* Is a part visible in this layout? */
export const partOn = (blocks, id) => blocks.some((b) => b?.type === 'core' && b.part === id && !b.hidden);

/* Replaces {count} in built-in texts. */
export const fill = (s, vars = {}) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));

/* Every address a menu link to this page may use: its path, plus the matching home anchor (for example /#case-studies). */
export const pagePaths = (d = {}) => [pagePath(d), ...((d.builtin && SYSTEM_BY_KEY[d.builtin]?.aliases) || [])];

/* Hosts that count as "this site": the browser's host, the site address setting, and any extra hosts passed in (the server passes the host the admin is open on). */
const ownHosts = (extra = []) => {
  const out = [...extra];
  try { if (typeof window !== 'undefined') out.push(window.location.host); } catch {}
  try { if (process.env.NEXT_PUBLIC_SITE_URL) out.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).host); } catch {}
  return out.filter(Boolean).map((h) => String(h).split(',')[0].trim().replace(/^www\./, '').toLowerCase());
  // '*' (used for menu switches on inner pages): a full link ending in this page's address counts as this page, whatever the domain.
};

/* Same address, ignoring a trailing slash, letter case and the site's own domain (with or without www). path may be a list of addresses. */
export function samePath(href = '', path = '', hosts = []) {
  const own = ownHosts(hosts);
  const norm = (h) => {
    let x = String(h || '').trim().split('?')[0];
    if (/^https?:\/\//i.test(x) || x.startsWith('//')) {
      try { const u = new URL(x.startsWith('//') ? `https:${x}` : x); const mine = own.includes(u.host.replace(/^www\./, '').toLowerCase()) || (own.includes('*') && u.pathname !== '/');
        if (!mine) return `ext:${x}`; x = u.pathname + u.hash; } catch { return `ext:${x}`; }
    } else if (/^[a-z]+:/i.test(x)) return `ext:${x}`;
    x = x.replace(/\/+(#|$)/, '$1');
    return (x || '/').toLowerCase();
  };
  const a = norm(href);
  return (Array.isArray(path) ? path : [path]).some((p) => norm(p) === a);
}
