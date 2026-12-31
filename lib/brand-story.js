/* The home page story: what a brand needs from its first day to its tenth year, and which of our services does it.
   Each step names a 3D shape (components/site/agency/story/shapes.js), a colour for the light behind it and the services it links to.
   Names and prices of the services come from Admin > Services; a service that is switched off drops out by itself. */

export const STORY = [
  {
    id: 'day-one', shape: 'field', glow: '#3B46F0', name: 'Day one',
    title: 'Your brand starts as one small square.',
    text: 'You know your work. Online you are one dot among millions, and nobody can tell yet why they should pick you.',
    needLabel: 'Where we begin', need: 'A free 30 minute call. You leave with a list of what to do first, a price and a date.',
    links: [{ label: 'Book the call', href: '/contact' }],
  },
  {
    id: 'identity', shape: 'letters', glow: '#8B45FF', name: 'Brand identity',
    title: 'First, it gets a look people remember.',
    text: 'A mark, two typefaces and a few colours that hold up on a van, a phone and an invoice.',
    need: 'your logo looks different every place it appears.',
    services: ['brand-identity', 'email-template-design'],
  },
  {
    id: 'website', shape: 'browser', glow: '#0A6BFF', name: 'Website',
    title: 'Then it gets a home.',
    text: 'A site that says what you do, proves it and makes getting in touch easy.',
    need: 'you have no site, or one you avoid sending people to.',
    services: ['web-design', 'ecommerce-website-development', 'landing-page-design'],
  },
  {
    id: 'search', shape: 'pin', glow: '#E04BFF', name: 'Google, Maps and AI search',
    title: 'Then people nearby find it.',
    text: 'We put your pages, your map listing and your reviews in order, so search engines and AI answers know who you are and where you work.',
    need: 'people only find you when they already know your name.',
    services: ['seo', 'google-business-profile', 'ai-search-visibility'],
  },
  {
    id: 'marketing', shape: 'megaphone', glow: '#00A8F0', name: 'Marketing and video',
    title: 'Then word gets around.',
    text: 'Ads for this month, video and social posts for the months after. One message, cut to fit each place.',
    need: 'the site is good and the phone is still quiet.',
    services: ['digital-marketing', 'video-editing'],
  },
  {
    id: 'automation', shape: 'chat', glow: '#7527EE', name: 'AI and automation',
    title: 'Then it answers while you sleep.',
    text: 'Every enquiry gets a reply, a question and a time to choose from. Your team picks up where the system stops.',
    need: 'messages wait until morning.',
    services: ['ai-automation', 'marketing-automation', 'automation-crm'],
  },
  {
    id: 'care', shape: 'shield', glow: '#00CFFF', name: 'Care',
    title: 'And somebody keeps watch.',
    text: 'Backups, updates, repairs and a short note every month. When something breaks, you hear it from us first.',
    need: 'nobody remembers who last updated the site.',
    services: ['website-care', 'maintenance', 'website-security'],
  },
  {
    id: 'whole', shape: 'mark', glow: '#6228EE', name: 'All of it',
    title: 'One square became a brand.',
    text: 'The same team from the first call to the years after it. Start at the beginning, or join at the step you are on now.',
    links: [{ label: 'Find your step', href: '#your-plan' }, { label: 'Book a free call', href: '/contact' }],
  },
];

/* "Where is your brand today?": the same steps as a checklist. The first one that is not ticked is where to start. */
export const PLAN = [
  { id: 'identity', have: 'A logo and colours we use everywhere', next: 'Give the brand one look', why: 'Everything after this carries your logo and colours. Settle them once and the website, the ads and the invoices all match.' },
  { id: 'website', have: 'A website we are happy to show', next: 'Build the website', why: 'Search, ads and automation all send people somewhere. That place has to be ready before you pay to fill it.' },
  { id: 'search', have: 'New customers find us on Google', next: 'Get found on Google and Maps', why: 'People are already searching for what you do. This is slow work that keeps paying, so it goes in early.' },
  { id: 'marketing', have: 'Regular ads, video or posts', next: 'Bring people in with ads and video', why: 'The site works and search is moving. Now you can decide how many people see it this month.' },
  { id: 'automation', have: 'Every enquiry gets a quick reply', next: 'Answer every enquiry automatically', why: 'More visitors means more messages. A reply within a minute keeps the ones you already paid for.' },
  { id: 'care', have: 'Someone looks after all of it', next: 'Hand the upkeep to us', why: 'You have built something worth protecting. Backups, updates and small changes keep it that way.' },
];

export const storyStep = (id) => STORY.find((s) => s.id === id);

/* Services > the same story, now with every service in its step. */
const SOFTWARE = { id: 'software', shape: 'phone', glow: '#4B5BFF', name: 'Software and apps', title: 'Then it gets tools of its own.', text: 'When the ready-made tools stop fitting, we build one that works the way your team does.', need: 'your business runs on five spreadsheets and a group chat.' };
const STEP_OF = {
  identity: ['brand-identity', 'email-template-design'], search: ['seo', 'google-business-profile', 'ai-search-visibility'], marketing: ['digital-marketing', 'video-editing'],
  automation: ['ai-automation', 'marketing-automation', 'automation-crm', 'agentic-ai-automation', 'ai-integration', 'virtual-assistant'], software: ['api-integration', 'wordpress-plugin-development'], care: ['website-care', 'maintenance', 'website-security'],
};
const BY_GROUP = { Brand: 'identity', Websites: 'website', Software: 'software', Automation: 'automation', Growth: 'marketing' };
/* Which step a service belongs to: by its address, else by its group. */
export const stepOf = (s) => Object.keys(STEP_OF).find((k) => STEP_OF[k].includes(s?.slug)) || BY_GROUP[s?.group] || (/seo|search/.test(s?.slug || '') ? 'search' : 'website');
export const stepInfo = (id) => (id === 'software' ? SOFTWARE : storyStep(id));
export const chaptersOf = (services = []) => ['identity', 'website', 'search', 'marketing', 'automation', 'software', 'care'].map((id) => ({ ...stepInfo(id), items: services.filter((s) => stepOf(s) === id) })).filter((c) => c.items.length);

/* The 3D shape at the top of a page you made yourself, from the words in its address. */
const SHAPE_WORDS = [[/(^|-)(seo|search|maps?|google-business)(-|$)/, 'pin'], [/ads|video|marketing|social/, 'megaphone'], [/(^|-)ai(-|$)|chat|automation|crm|assistant/, 'chat'], [/care|mainten|security|hosting/, 'shield'], [/(^|-)(app|apps|software|saas)(-|$)/, 'phone'], [/brand|logo/, 'letters'], [/pric|plans/, 'tag'], [/faq|help|question/, 'question'], [/platform|website|design|development|shop|store/, 'browser']];
export const shapeFor = (slug = '') => SHAPE_WORDS.find(([re]) => re.test(slug))?.[1] || 'mark';
