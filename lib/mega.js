/* Mega menus: turns the saved config on a header link into what the header draws.
   Server-side (it can read services, places and landing pages), returns plain data. */
import { chaptersOf } from './brand-story';
import { fromPrice } from './from-price';
import { projectsIn } from './related';
import { project } from './client-map';

export const MEGA_LAYOUTS = ['services', 'icons', 'featured', 'columns', 'areas'];
const s = (v, n = 160) => String(v ?? '').trim().slice(0, n);
const href = (h) => { const x = s(h, 300); return x || '#'; };

const uses = (links, layout) => links.some((l) => l?.mega?.enabled && l.mega.layout === layout);
export const needsAreas = (links = []) => uses(links, 'areas');
export const needsServices = (links = []) => uses(links, 'services');

/* Where our places are, for the small map in the menu: latitude and longitude. */
export const SPOT = {
  'new-york': [40.7, -74], 'los-angeles': [34, -118.2], houston: [29.8, -95.4], chicago: [41.9, -87.7], miami: [25.8, -80.2], 'san-diego': [32.8, -117.2], dallas: [32.8, -96.8], 'washington-dc': [38.9, -77], 'new-jersey': [40.2, -74.7],
  'las-vegas': [36.2, -115.2], austin: [30.3, -97.7], portland: [45.5, -122.7], nashville: [36.2, -86.8], denver: [39.7, -105], seattle: [47.6, -122.3], phoenix: [33.5, -112.1], toronto: [43.7, -79.4], vancouver: [49.3, -123.1], edmonton: [53.5, -113.5],
};
export const spot = (slug) => (SPOT[slug] ? project(...SPOT[slug]).map(Math.round) : undefined);
const count = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : '');

/* Services: one tab per step of the brand story, every service under it with its price. */
const serviceTabs = (services) => chaptersOf(services).map((c) => ({
  id: c.id, name: c.name, line: c.title, shape: c.shape, href: `/services#${c.id}`,
  items: c.items.map((x) => ({ label: x.name, href: `/services/${x.slug}`, icon: x.icon, desc: fromPrice(x.from) || 'Custom quote' })),
}));

/* Places: one tab per country, its cities and the trades we have a page for. */
function areaTabs(areas, pages, projects) {
  const bySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
  return areas.filter((a) => !a.parent || !bySlug[a.parent]).map((a) => {
    const kids = areas.filter((k) => k.parent === a.slug); const inside = [a.slug, ...kids.map((k) => k.slug)];
    return {
      id: a.slug, name: a.name, flag: a.flag, line: a.summary, href: `/service-areas/${a.slug}`,
      items: (kids.length ? kids : [a]).map((k) => ({ label: k.name, flag: k.flag, href: `/service-areas/${k.slug}`, at: spot(k.slug), desc: count(projectsIn(k.name, projects).length, 'client site', 'client sites') || 'Online, in your time zone' })),
      pages: pages.filter((p) => inside.includes(p.area)).slice(0, 6).map((p) => ({ label: `${p.niche || p.title}`, desc: bySlug[p.area]?.name || '', href: `/service-areas/${p.slug}` })),
    };
  });
}

export function resolveMega(links = [], { areas = [], pages = [], services = [], projects = [] } = {}) {
  return links.map((l) => {
    const { mega: m, ...rest } = l || {};
    if (!m || !m.enabled) return rest;
    const layout = MEGA_LAYOUTS.includes(m.layout) ? m.layout : 'icons';
    const f = m.featured || {};
    const featured = f.show && (f.title || f.image) ? { label: s(f.label, 40), title: s(f.title, 90), text: s(f.text, 200), image: s(f.image, 400), linkLabel: s(f.linkLabel, 40) || 'Learn more', href: href(f.href), accent: /^#[0-9a-f]{6}$/i.test(f.accent || '') ? f.accent : '' } : null;
    const bottom = (m.bottom?.show !== false ? (m.bottom?.links || []) : []).filter((b) => b?.label).slice(0, 4).map((b) => ({ label: s(b.label, 40), href: href(b.href), icon: s(b.icon, 40) }));
    let columns = []; let tabs = [];
    if (layout === 'services') tabs = serviceTabs(services);
    else if (layout === 'areas') {
      tabs = areaTabs(areas, pages, projects);
      if (!bottom.length) bottom.push({ label: s(m.areas?.allLabel, 40) || 'All locations', href: s(m.areas?.allHref, 200) || '/service-areas', icon: 'MapPin' });
    } else {
      columns = (m.columns || []).slice(0, 4).map((c) => ({ title: s(c?.title, 50), items: (c?.items || []).filter((i) => i?.label).slice(0, 8).map((i) => ({ label: s(i.label, 70), desc: s(i.desc, 120), href: href(i.href), icon: s(i.icon, 40), badge: s(i.badge, 16) })) })).filter((c) => c.items.length);
    }
    if (!columns.length && !featured && !tabs.length) return rest;
    return { ...rest, mega: { layout, columns, tabs, featured, bottom, intro: s(m.intro, 120) } };
  });
}
