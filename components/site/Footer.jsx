import Link from '@/components/site/QuickLink';
import { ArrowUpRight } from 'lucide-react';
import SocialIcon from './SocialIcon';
import { InstallLink } from './InstallApp';
import RichText from './RichText';

const ext = (h = '') => /^https?:/.test(h);
const STATUS = { live: null, beta: 'Beta', 'coming-soon': 'Soon' };
/* Link columns per row on a wide screen, chosen in Admin > Header and footer. Written out in full so Tailwind keeps every class. */
const COLS = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-3 lg:grid-cols-5' };

export default function Footer({ site, nav = {}, pages = [], apps = [] }) {
  const year = new Date().getFullYear();
  const tokens = { year, site: site.name };
  const cols = [...(nav.footerColumns || [])];
  if (pages.length) cols.push({ title: 'Legal', links: pages.map((p) => ({ label: p.title, href: `/${p.slug}` })) });
  return (
    <footer data-theme="dark" className="no-print bg-base text-body">
      <div className="shell grid gap-14 border-t border-line pb-16 pt-16 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" src="/brand/icon-96.webp" alt="" width="44" height="44" className="h-11 w-11 object-contain" />
            <span className="font-display text-2xl font-medium tracking-tight text-ink">{site.name}</span>
          </Link>
          <RichText as="p" html={site.footerNote} tokens={tokens} className="mt-6 max-w-sm text-[1.05rem] leading-relaxed" />
          <ul className="mt-7 space-y-2 text-[1.05rem]">
            <li><a href={`mailto:${site.email}`} className="text-ink hover:underline">{site.email}</a></li>
            <li><a href={`tel:${site.phoneTel}`} className="text-ink hover:underline">{site.phone}</a></li>
            <li>{site.location}</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            {(site.socials || []).map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="grid h-11 w-11 place-items-center rounded-lg bg-raised text-ink transition-colors hover:bg-signal hover:text-white"><SocialIcon label={s.label} url={s.url} /></a>
            ))}
          </div>
        </div>
        <div className={`grid gap-10 sm:grid-cols-2 ${COLS[nav.footerColumnCount] || COLS[4]}`}>
          {cols.map((c) => <FooterCol key={c.title} title={c.title} links={c.links || []} />)}
          {apps.length > 0 && <FooterCol title={nav.appsTitle || 'Products'} links={apps.map((a) => ({ label: `${a.name}${STATUS[a.status] ? ` (${STATUS[a.status]})` : ''}`, href: a.url || '/apps' }))} />}
        </div>
      </div>
      <div className="shell flex flex-col gap-3 pb-10 text-[0.95rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <RichText as="p" html={nav.copyrightText || '© {year} {site}. All rights reserved.'} tokens={tokens} />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2"><InstallLink />{nav.bottomText && <RichText as="p" html={nav.bottomText} tokens={tokens} />}</div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h2 className="font-display text-lg font-medium text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label + l.href}>
            {ext(l.href) || l.newTab
              ? <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-body transition hover:text-signal">{l.label}<ArrowUpRight size={12} className="opacity-50" /></a>
              : <Link href={l.href || '/'} className="text-body transition hover:text-signal">{l.label}</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
