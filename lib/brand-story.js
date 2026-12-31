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
    proof: { text: 'Drain Great Plumbing has a page for each of 23 cities.', label: 'See the story', href: '/case-studies/drain-great-plumbing-monrovia-local-seo-website' },
    services: ['local-seo', 'seo', 'generative-engine-optimization'],
  },
  {
    id: 'marketing', shape: 'megaphone', glow: '#00A8F0', name: 'Marketing and video',
    title: 'Then word gets around.',
    text: 'Ads for this month, video and social posts for the months after. One message, cut to fit each place.',
    need: 'the site is good and the phone is still quiet.',
    services: ['google-ads', 'social-media-management', 'video-editing'],
  },
  {
    id: 'automation', shape: 'robot', glow: '#7527EE', name: 'AI that answers',
    title: 'Then it answers while you sleep.',
    text: 'A chatbot on the site, a voice on the phone. They know your prices and your hours, book the visit and call a person when it matters.',
    need: 'messages wait until morning.',
    proof: { text: 'JS Law takes consultation requests day and night.', label: 'Read how', href: '/case-studies/js-law-consultations-around-the-clock' },
    services: ['ai-chatbot', 'ai-voice-agent', 'whatsapp-ai-assistant'],
  },
  {
    id: 'routine', shape: 'gears', glow: '#4B5BFF', name: 'Automation',
    title: 'Then the paperwork does itself.',
    text: 'The lead lands in your list, the reminder goes out, the invoice follows. Nobody copies anything from one window to another.',
    need: 'your evenings belong to a spreadsheet.',
    services: ['automation-crm', 'marketing-automation', 'agentic-ai-automation'],
  },
  {
    id: 'care', shape: 'shield', glow: '#00CFFF', name: 'Care',
    title: 'And somebody keeps watch.',
    text: 'Backups, updates, repairs and a short note every month. When something breaks, you hear it from us first.',
    need: 'nobody remembers who last updated the site.',
    proof: { text: 'Storeganise has been with us since 2024.', label: 'See what we look after', href: '/case-studies/storeganise-self-storage-software-website' },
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
/* On the services and pricing pages, ads and AI have a step of their own. */
const ADS = { id: 'ads', shape: 'megaphone', glow: '#00A8F0', name: 'Ads and tracking', title: 'Then you decide how many come.', text: 'Search, social and AI ads with one flat fee, and a report that says which of them made the phone ring.', need: 'you want customers this month, not next year.' };
const AI = { id: 'ai', shape: 'robot', glow: '#7527EE', name: 'AI services', title: 'Then it answers while you sleep.', text: 'Assistants that reply, book, read and sort, built on your own facts and checked by a person.', need: 'good people spend their day on questions a machine could answer.' };
const OWN = { marketing: { shape: 'article', name: 'Content, social and video', text: 'Articles, posts and videos for the months after the ads. One message, cut to fit each place.' }, automation: { shape: 'gears', name: 'Automation and assistants', title: 'Then the routine runs itself.', text: 'Forms, follow-ups, invoices and reports move on their own. Your team picks up where the system stops.', need: 'someone copies the same thing twice a day.' }, search: { name: 'Google, Maps and AI search' } };
const STEP_OF = {
  identity: ['brand-identity', 'email-template-design'], search: ['seo', 'local-seo', 'google-business-profile', 'technical-seo', 'ai-search-visibility', 'answer-engine-optimization', 'generative-engine-optimization'],
  ads: ['google-ads', 'meta-ads', 'tiktok-ads', 'linkedin-ads', 'chatgpt-ads', 'lead-tracking'], marketing: ['digital-marketing', 'content-marketing', 'social-media-management', 'video-editing'],
  automation: ['ai-automation', 'marketing-automation', 'automation-crm', 'virtual-assistant'], software: ['api-integration', 'wordpress-plugin-development'], care: ['website-care', 'maintenance', 'website-security'],
};
const BY_GROUP = { Brand: 'identity', Websites: 'website', Software: 'software', Automation: 'automation', AI: 'ai', Growth: 'marketing' };
/* Which step a service belongs to: by its address, else by its group. */
export const stepOf = (s) => Object.keys(STEP_OF).find((k) => STEP_OF[k].includes(s?.slug)) || BY_GROUP[s?.group] || (/seo|search/.test(s?.slug || '') ? 'search' : 'website');
export const stepInfo = (id) => ({ software: SOFTWARE, ads: ADS, ai: AI }[id] || { ...storyStep(id), ...OWN[id] });
export const chaptersOf = (services = []) => ['identity', 'website', 'search', 'ads', 'marketing', 'ai', 'automation', 'software', 'care'].map((id) => ({ ...stepInfo(id), items: services.filter((s) => stepOf(s) === id) })).filter((c) => c.items.length);

/* The 3D shape at the top of a page you made yourself, from the words in its address. */
const SHAPE_WORDS = [[/(^|-)(seo|search|maps?|google-business)(-|$)/, 'pin'], [/ads|video|marketing|social/, 'megaphone'], [/(^|-)ai(-|$)|chat|crm|assistant/, 'chat'], [/automation|workflow/, 'gears'], [/^about/, 'team'], [/care|mainten|security|hosting/, 'shield'], [/(^|-)(app|apps|software|saas)(-|$)/, 'phone'], [/brand|logo/, 'letters'], [/pric|plans/, 'tag'], [/faq|help|question/, 'question'], [/platform|website|design|development|shop|store/, 'browser']];
export const shapeFor = (slug = '') => SHAPE_WORDS.find(([re]) => re.test(slug))?.[1] || 'mark';
