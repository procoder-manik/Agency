/* The kinds of business we work for, read from the "Industry" of a project or a case study. The first match wins. */
const SECTORS = [
  ['trades', 'Home and trades', /plumb|hvac|heating|roof|garage|awning|locksmith|solar|chimney|duct|foundation|contractor|restoration|water damage|landscap|forestry|cleaning/i],
  ['health', 'Health and care', /health|medical|\bdent|chiro|therap|counsel|clinic|care|pediatric|medicine|iv therapy|emdr/i],
  ['beauty', 'Beauty and fitness', /salon|barber|spa|massage|gym|fitness|crossfit|training gym/i],
  ['shops', 'Shops and food', /(?<!repair )shop|store$|pet supply|restaurant|testing devices|products/i],
  ['money', 'Law, money and property', /law|legal|mortgage|real estate|reverse/i],
  ['moving', 'Storage, moving and cars', /storage|moving|chauffeur|detailing|auto repair|car repair|dog hotel/i],
  ['tech', 'Agencies and software', /seo|agency|software|it support|managed it|crypto|developer/i],
];
export const sectorOf = (industry = '') => SECTORS.find(([, , re]) => re.test(industry))?.[0] || 'other';
export const sectorName = (id) => SECTORS.find(([x]) => x === id)?.[1] || 'Coaching, events and more';
/* [{ id, name, n }], largest first, "other" at the end. */
export const sectorsIn = (list = []) => { const n = {}; list.forEach((x) => { const s = sectorOf(x.industry); n[s] = (n[s] || 0) + 1; }); return Object.entries(n).sort((a, b) => (a[0] === 'other') - (b[0] === 'other') || b[1] - a[1]).map(([id, c]) => ({ id, name: sectorName(id), n: c })); };
