'use client';
import { useState } from 'react';
import CaseGrid from './CaseGrid';
import ScrollTabs from './ScrollTabs';
import LoadMore from './LoadMore';

/* All client stories with a filter by kind of business. list: cards with a "sector"; tabs: [{ id, name, n }]. */
export default function CaseExplorer({ list = [], tabs = [], first = 11 }) {
  const [on, setOn] = useState('all'); const [all, setAll] = useState(false);
  const shown = on === 'all' ? list : list.filter((c) => c.sector === on); const cut = !all && shown.length > first ? shown.slice(0, first) : shown;
  return (
    <>
      {tabs.length > 1 && <ScrollTabs className="mb-10" label="Filter by kind of business" pillId="cs-pill" active={on} onChange={(v) => { setOn(v); setAll(false); }} items={[{ key: 'all', name: 'All stories', n: list.length }, ...tabs.map((t) => ({ key: t.id, name: t.name, n: t.n }))]} />}
      <CaseGrid key={on} list={cut} />
      {/* the rest stays in the page as plain links, for readers and search engines */}
      {cut.length < shown.length && <><LoadMore left={shown.length - cut.length} onClick={() => setAll(true)} /><ul className="cs-rest">{shown.slice(cut.length).map((c) => <li key={c.slug}><a href={`/case-studies/${c.slug}`}><b>{c.client}</b><span>{c.title}</span></a></li>)}</ul></>}
    </>
  );
}
