/* "What do you need?" in the customer's words, and the packages that answer it. Prices always come from the packages themselves. */
const NEEDS = [
  ['A new website', '/services/business-website-design', 'business-website-design'],
  ['An online store', '/services/ecommerce-website-development', 'ecommerce-website-development'],
  ['A landing page for ads', '/services/landing-page-design', 'landing-page-design'],
  ['A redesign or a move', '/services/website-redesign', 'website-redesign'],
  ['Someone to look after my site', '/services/maintenance', 'maintenance'],
  ['My site was hacked', '/services/website-security', 'website-security'],
  ['More calls from my town', '/services/local-seo', 'local-seo'],
  ['ChatGPT should know us', '/services/generative-engine-optimization', 'generative-engine-optimization'],
  ['Ads that bring leads', '/services/google-ads', 'google-ads'],
  ['Posts every week', '/services/social-media-management', 'social-media-management'],
  ['Video for my channel', '/services/video-editing', 'video-editing'],
  ['A chatbot that answers', '/services/ai-chatbot', 'ai-chatbot'],
  ['Someone to pick up the phone', '/services/ai-voice-agent', 'ai-voice-agent'],
  ['Less manual work', '/services/automation-crm', 'automation-crm'],
  ['Custom software', '/services/custom-software-development', 'custom-software-development'],
];

export const priceNeeds = (services = []) => NEEDS.map(([label, href, slug]) => {
  const s = services.find((x) => x.slug === slug);
  const packages = (s?.packages || []).slice(0, 3).map((p) => ({ slug: p.slug, name: p.name, tagline: p.tagline, price: p.price, from: !!p.priceMax, currency: p.currency, billing: p.billing, days: p.deliveryDays, features: (p.features || []).slice(0, 3) }));
  return { label, href, packages };
}).filter((n) => n.packages.length);

/* The price board on /pricing: only what a card shows. */
export const boardGroups = (services = [], chapters = []) => chapters.map((c) => ({ id: c.id, name: c.name, services: c.items.filter((s) => s.packages?.length).map((s) => ({ slug: s.slug, name: s.name, line: s.summary || s.tagline || '',
  packages: s.packages.slice(0, 4).map((p) => ({ slug: p.slug, name: p.name, tagline: p.tagline, price: p.price, ...(p.priceMax ? { priceMax: 1 } : {}), currency: p.currency, billing: p.billing, ...(p.deliveryDays ? { days: p.deliveryDays } : {}), ...(p.popular ? { popular: true } : {}), ...(p.checkoutMode === 'quote' ? { checkoutMode: 'quote' } : {}), ...(p.monthlyYearly ? { monthlyYearly: true, yearlyDiscount: p.yearlyDiscount, yearlyPrice: p.yearlyPrice } : {}), features: (p.features || []).slice(0, 7) })) })) })).filter((c) => c.services.length);

/* "Put your own plan together": one line per wish, with the package behind it. one: only one of the group can be ticked. */
const PLAN = [
  { title: 'A place of your own', one: true, items: [['A one-page site', 'business-website-design-one-page-website'], ['A site with a page per service', 'business-website-design-small-business-site'], ['A larger site with town pages', 'business-website-design-business-website-pro'], ['An online shop', 'ecommerce-website-development-e-commerce-store']] },
  { title: 'A look', items: [['A logo', 'brand-logo'], ['A Google profile that is filled in', 'gbp-setup']] },
  { title: 'People who find it', items: [['Local SEO', 'local-seo'], ['Google Ads', 'ads-management'], ['Posts on social media', 'social-media-starter'], ['Two articles a month', 'content-starter'], ['Know where each call comes from', 'lead-tracking-setup']] },
  { title: 'Hands that never sleep', items: [['A chatbot on the site', 'ai-chatbot-basic'], ['A phone line that always answers', 'ai-voice-after-hours'], ['A reply to every lead in a minute', 'ai-lead-reply'], ['One boring task automated', 'automation-crm-workflow-automation']] },
  { title: 'Somebody who looks after it', one: true, items: [['Updates and backups', 'maintenance-basic-maintenance'], ['Updates, backups and small changes', 'maintenance-standard-care']] },
];
export const planGroups = (services = []) => {
  const all = Object.fromEntries(services.flatMap((s) => s.packages || []).map((p) => [p.slug, p]));
  return PLAN.map((g) => ({ ...g, items: g.items.filter(([, slug]) => all[slug]).map(([label, slug]) => { const p = all[slug]; return { slug, label, name: p.name, price: p.price, from: !!p.priceMax, monthly: p.billing === 'monthly' }; }) })).filter((g) => g.items.length);
};
