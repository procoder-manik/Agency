/* "What do you need?" in the customer's words, and the packages that answer it. Prices always come from the packages themselves. */
const NEEDS = [
  ['A new website', '/services/business-website-design', 'business-website-design'],
  ['An online store', '/services/ecommerce-website-development', 'ecommerce-website-development'],
  ['A landing page for ads', '/services/landing-page-design', 'landing-page-design'],
  ['A redesign or a move', '/services/website-redesign', 'website-redesign'],
  ['Someone to look after my site', '/services/maintenance', 'maintenance'],
  ['My site was hacked', '/services/website-security', 'website-security'],
  ['More people from Google', '/services/seo', 'seo'],
  ['Ads and social media', '/services/digital-marketing', 'digital-marketing'],
  ['Video for my channel', '/services/video-editing', 'video-editing'],
  ['Less manual work', '/services/automation-crm', 'automation-crm'],
  ['Custom software', '/services/custom-software-development', 'custom-software-development'],
];

export const priceNeeds = (services = []) => NEEDS.map(([label, href, slug]) => {
  const s = services.find((x) => x.slug === slug);
  const packages = (s?.packages || []).slice(0, 3).map((p) => ({ slug: p.slug, name: p.name, tagline: p.tagline, price: p.price, from: !!p.priceMax, currency: p.currency, billing: p.billing, days: p.deliveryDays, features: (p.features || []).slice(0, 3) }));
  return { label, href, packages };
}).filter((n) => n.packages.length);
