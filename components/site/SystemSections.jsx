import { Fragment, Suspense } from 'react';
import Blocks from './blocks/Blocks';

/* Renders a built-in page from its layout: built-in parts (type "core") come from `parts`,
   every other block is a normal page section made in Admin > Pages. */
/* Suspense splits the start-up work: the browser brings the sections to life one by one, so a phone stays quick to the touch. */
/* tops: parts that already leave room for the fixed header when they come first. */
export default function SystemSections({ layout = [], parts = {}, tops = [] }) {
  const out = []; let run = []; let atTop = true;
  const flush = () => { if (run.length) { out.push(<Suspense key={`b${out.length}`} fallback={null}><Blocks blocks={run} atTop={atTop} /></Suspense>); atTop = false; run = []; } };
  layout.forEach((b, i) => {
    if (!b || b.hidden) return;
    if (b.type === 'core') {
      flush();
      const fn = parts[b.part];
      const node = typeof fn === 'function' ? fn(b) : null;
      if (node && atTop && !tops.includes(b.part)) out.push(<div key="top" className="pt-28 sm:pt-32" aria-hidden="true" />);
      if (node) { out.push(atTop ? <Fragment key={`c${i}`}>{node}</Fragment> : <Suspense key={`c${i}`} fallback={null}>{node}</Suspense>); atTop = false; }
    } else run.push(b);
  });
  flush();
  return <>{out}</>;
}
