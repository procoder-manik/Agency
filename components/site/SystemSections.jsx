import { Fragment } from 'react';
import Blocks from './blocks/Blocks';

/* Renders a built-in page from its layout: built-in parts (type "core") come from `parts`,
   every other block is a normal page section made in Admin > Pages. */
/* React's <Activity> (19.2; the React inside Next 15.5 has it, only not under that name yet). Each section comes to life on its own
   in a spare moment, so a phone stays quick to the touch. Not Suspense: that moves large sections to the end of the HTML and lets
   a script put them back, which loses the visitor's place when they go back and hides the text from readers without scripts. */
const Part = Symbol.for('react.activity');

/* tops: parts that already leave room for the fixed header when they come first. */
export default function SystemSections({ layout = [], parts = {}, tops = [] }) {
  const out = []; let run = []; let atTop = true;
  const flush = () => { if (run.length) { out.push(<Part key={`b${out.length}`} mode="visible"><Blocks blocks={run} atTop={atTop} /></Part>); atTop = false; run = []; } };
  layout.forEach((b, i) => {
    if (!b || b.hidden) return;
    if (b.type === 'core') {
      flush();
      const fn = parts[b.part];
      const node = typeof fn === 'function' ? fn(b) : null;
      if (node && atTop && !tops.includes(b.part)) out.push(<div key="top" className="pt-28 sm:pt-32" aria-hidden="true" />);
      if (node) { out.push(atTop ? <Fragment key={`c${i}`}>{node}</Fragment> : <Part key={`c${i}`} mode="visible">{node}</Part>); atTop = false; }
    } else run.push(b);
  });
  flush();
  return <>{out}</>;
}
