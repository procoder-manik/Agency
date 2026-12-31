import Link from '@/components/site/QuickLink';

/* Plain links between related pages, with the page name as the link text: visitors find the next step and search
   engines learn how the pages relate. links: [{ href, label }] */
export default function RelatedServices({ title, links = [] }) {
  if (!links.length) return null;
  return (
    <nav className="shell py-12" aria-label={title}>
      <h2 className="h-part">{title}</h2>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-[1.15rem] font-medium">
        {links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-2 text-ink underline decoration-line decoration-2 underline-offset-8 transition-colors hover:text-signal hover:decoration-signal">{l.label}</Link></li>)}
      </ul>
    </nav>
  );
}
