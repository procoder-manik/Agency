import CaseStudyCard from './CaseStudyCard';

/* Client stories in turn: one across the page, then three beside each other. The last row is always full. */
export default function CaseGrid({ list }) {
  const rows = []; let i = 0; let side = 0;
  while (i < list.length) { rows.push({ wide: list[i], flip: side % 2 === 1 }); i += 1; side += 1; const left = list.length - i; const n = left === 4 || left === 2 ? 2 : left === 1 ? 0 : 3; if (n && left) { rows.push({ slim: list.slice(i, i + n) }); i += n; } }
  return (
    <div className="grid gap-6 lg:gap-8">
      {rows.map((r) => (r.wide ? <CaseStudyCard key={r.wide.slug} c={r.wide} variant="feature" flip={r.flip} />
        : <div key={r.slim[0].slug} className={`grid gap-6 md:grid-cols-2 lg:gap-8 ${r.slim.length === 3 ? 'odd-last xl:grid-cols-3' : ''}`}>{r.slim.map((c) => <CaseStudyCard key={c.slug} c={c} />)}</div>))}
    </div>
  );
}
