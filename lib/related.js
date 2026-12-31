/* Which service pages belong with a project: matched on how it was built. Only services that are switched on are linked. */
export function servicesForProject(project, services = []) {
  const how = `${project.platformType || ''} ${project.cms || ''} ${(project.technologies || []).join(' ')}`.toLowerCase();
  const want = [];
  if (/wordpress|elementor/.test(how)) want.push('wordpress-development');
  if (/woocommerce|shopify/.test(how)) want.push('ecommerce-website-development');
  if (/custom|next\.js|react|node/.test(how)) want.push('custom-website-development');
  want.push('business-website-design', 'website-redesign', 'seo', 'maintenance');
  return [...new Set(want)].map((slug) => services.find((s) => s.slug === slug)).filter(Boolean).slice(0, 5)
    .map((s) => ({ href: `/services/${s.slug}`, label: s.name }));
}

const CANADA = /, (BC|AB|SK|MB|ON|QC|NS|NB|NL|PE)$/; const STATE = { 'new york': 'NY', 'new jersey': 'NJ', california: 'CA', texas: 'TX', florida: 'FL', illinois: 'IL', washington: 'WA', oregon: 'OR', georgia: 'GA', ohio: 'OH', arizona: 'AZ', colorado: 'CO', virginia: 'VA' };
/* The towns people mean when they name a big city. */
const NEAR = {
  'los angeles': ['north hollywood, ca', 'monrovia, ca', 'irvine, ca'], chicago: ['addison, il', 'northfield, il'], miami: ['boca raton, fl', 'boynton beach, fl', 'weston, fl', 'west palm beach, fl'], dallas: ['frisco, tx', 'richardson, tx'],
  'washington dc': ['washington, dc', 'alexandria, va', 'woodbridge, va', 'rockville, md'], denver: ['centennial, co'], seattle: ['bellevue, wa'], phoenix: ['goodyear, az'], toronto: ['brampton, on', 'vaughan, on', 'mississauga, on', 'barrie, on'], vancouver: ['north vancouver, bc', 'surrey, bc'], portland: ['camas, wa', 'tigard, or'],
};
/* Client sites whose business is in a place: a country, a state or a city (from the project's "City" field). */
export function projectsIn(name, projects = []) {
  const n = String(name || '').trim().toLowerCase().split(' and ')[0]; if (!n) return [];
  const near = NEAR[n] || []; const end = n === 'united kingdom' ? 'uk' : n;
  const test = n === 'canada' ? (l) => CANADA.test(l) : /^(the )?(united states|usa)$/.test(n) ? (l) => /, [A-Z]{2}$/.test(l) && !CANADA.test(l) && !l.endsWith(', UK')
    : (l) => { const x = l.toLowerCase(); return near.includes(x) || (x.startsWith(n) && !(n === 'vancouver' && x.endsWith('wa'))) || (STATE[n] && l.endsWith(`, ${STATE[n]}`)) || x.endsWith(`, ${end}`); };
  return projects.filter((p) => p.location && test(p.location));
}
/* Client sites in a trade: "Dental clinics" finds a dental practice. */
export function projectsFor(niche, projects = []) {
  const words = String(niche || '').toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 4 && !/^(shops?|clinics?|services?|business|businesses|companies|company|repair|stores?)$/.test(w)).map((w) => w.slice(0, 5));
  return words.length ? projects.filter((p) => words.some((w) => String(p.industry || '').toLowerCase().includes(w))) : [];
}

/* Your own pages about one part of a service, linked from that service and from the list of services. */
const SPECIALS = {
  'video-editing': ['youtube-video-editing', 'short-form-video-editing'],
  'ai-automation': ['workflow-automation'], 'automation-crm': ['workflow-automation'],
  'web-development': ['platforms', 'nextjs-development', 'laravel-development', 'squarespace-design', 'wix-design'], 'web-design': ['platforms', 'squarespace-design', 'wix-design'],
};
const asLinks = (slugs, pages) => slugs.map((slug) => pages.find((p) => p.slug === slug && !p.seoNoindex)).filter(Boolean).map((p) => ({ href: `/${p.slug}`, label: p.title }));
export const specialsOf = (service, pages = []) => asLinks(SPECIALS[service] || [], pages);
export const allSpecials = (pages = []) => asLinks([...new Set([...['video-editing', 'ai-automation'].flatMap((k) => SPECIALS[k]), ...pages.filter((p) => /website|web-design|seo/.test(p.slug)).map((p) => p.slug), 'platforms'])], pages);
