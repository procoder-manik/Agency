'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ScrollTabs from './ScrollTabs';
import LoadMore from './LoadMore';
import { sectorOf, sectorsIn } from '@/lib/sectors';

const label = (p) => (p.platformType === 'custom' ? 'Custom code' : p.cms || 'Other');

export default function PortfolioGrid({ projects, look, perPage = 12 }) {
  const step = Math.max(3, Number(perPage) || 12);
  const [shown, setShown] = useState(step);
  const [kind, setKind] = useState('all');
  const [f, setF] = useState('');
  const [q, setQ] = useState('');
  const moved = useRef(false); useEffect(() => { moved.current = true; const want = new URLSearchParams(window.location.search).get('for'); if (want && projects.some((p) => sectorOf(p.industry) === want)) setKind(want); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // the first view stands still, later ones fade in
  const filters = useMemo(() => {
    const counts = {}; projects.forEach((p) => { counts[label(p)] = (counts[label(p)] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [projects]);
  const kinds = useMemo(() => [{ key: 'all', name: 'All', n: projects.length }, ...sectorsIn(projects).map((x) => ({ key: x.id, name: x.name, n: x.n }))], [projects]);
  const list = projects.filter((p) => (kind === 'all' || sectorOf(p.industry) === kind) && (!f || label(p) === f) &&
    (!q || `${p.title} ${p.industry} ${p.summary} ${(p.services || []).join(' ')}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <div>
      <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        <ScrollTabs items={kinds} active={kind} onChange={(v) => { setKind(v); setShown(step); }} label="Filter by kind of business" pillId="pf-pill" className="lg:flex-1" />
        <div className="flex shrink-0 gap-2">
          <select value={f} onChange={(e) => { setF(e.target.value); setShown(step); }} className="field w-auto py-2.5 text-sm" aria-label="Filter by platform">
            <option value="">Any platform</option>{filters.map(([name, n]) => <option key={name} value={name}>{name} ({n})</option>)}
          </select>
          <label className="relative block">
            <span className="sr-only">Search projects</span>
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setShown(step); }} placeholder="Search projects" className="field w-full py-2.5 pl-10 text-sm sm:w-56" />
          </label>
        </div>
      </div>
      <div className="work-grid">
        {list.slice(0, shown).map((p, i) => <div key={p.slug} className={moved.current ? 'pf-row' : undefined} style={{ '--i': i % 3 }}><ProjectCard project={p} look={look} /></div>)}
      </div>
      {list.length > shown && <LoadMore left={list.length - shown} onClick={() => setShown((n) => n + step)} />}
      {!list.length && <p className="py-20 text-center text-muted">No projects match. Clear the search or pick another filter.</p>}
    </div>
  );
}
