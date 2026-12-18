'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Phone, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { cropped } from '@/lib/img';

/* Drawn example, used until a project has an old screenshot saved. Same plumber, same facts, two pages. */
const Old = () => (
  <div className="h-full bg-[#dfe3c8] text-[#222] [font-family:'Times_New_Roman',serif]">
    <div className="bg-[linear-gradient(#5d86c9,#1b3f86)] px-[3cqw] py-[1.6cqw] text-white"><p className="text-[3.3cqw] font-bold leading-none [text-shadow:1px 1px_2px_#000]">*** WELCOME TO PIPE &amp; SON ***</p><p className="text-[1.5cqw] italic">Your Plumbing Solutions Partner Since 1998</p></div>
    <div className="flex gap-[.3cqw] bg-[#8a1f1f] p-[.5cqw] text-[1.25cqw] font-bold text-[#ffe96b]">{['Home', 'About Us', 'Our Mission', 'Services', 'Gallery', 'Links', 'Guestbook', 'Contact'].map((x) => <span key={x} className="border border-[#ffe96b]/50 px-[1cqw] py-[.3cqw]">{x}</span>)}</div>
    <div className="grid grid-cols-[1fr_2.6fr_1fr] gap-[1.4cqw] p-[1.6cqw] text-[1.35cqw] leading-[1.35]">
      <div className="space-y-[1cqw]"><p className="border-2 border-[#1b3f86] bg-white p-[.8cqw]"><b className="text-[#8a1f1f]">NEWS!!</b><br />Our new website is here! Please check back soon for updates.</p><p className="bg-[#ffe96b] p-[.8cqw] text-center font-bold">You are visitor<br />0 0 4 1 7 2</p></div>
      <div className="border border-[#999] bg-white p-[1.4cqw] text-justify"><p className="mb-[.7cqw] text-center text-[2cqw] font-bold text-[#1b3f86] underline">About Our Company</p>Pipe &amp; Son is a leading provider of high quality plumbing solutions. We are committed to excellence and customer satisfaction. Our mission is to deliver value to our valued customers through our commitment to quality. We pride ourselves on our dedicated and professional approach to all aspects of plumbing, and our experienced team is always happy to help with any enquiry.<br /><br />For a quotation please download and print our form, fill it in, and post or fax it to the office. <span className="text-[#00f] underline">Click here</span> for the form (PDF, 4 MB).</div>
      <div className="space-y-[1cqw]"><p className="border-2 border-dashed border-[#8a1f1f] p-[.8cqw] text-center">Image<br />not found</p><p className="bg-white p-[.8cqw] text-[1.1cqw]">Tel: see Contact page<br />Best viewed at 1024 x 768</p></div>
    </div>
  </div>
);
const New = () => (
  <div className="relative h-full overflow-hidden bg-[#0d4f5c] font-sans text-white">
    <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" aria-hidden="true"><path d="M1000 150H760q-60 0-60 60v90q0 60 60 60h40q50 0 50 50v150" fill="none" stroke="#f2a65a" strokeWidth="54" /><path d="M735 210h-70M735 300h-70M823 448h54" stroke="#ffc98f" strokeWidth="16" /></svg>
    <div className="relative flex items-center justify-between px-[4cqw] py-[2.2cqw] text-[1.45cqw] font-semibold"><span className="font-display text-[2.1cqw]">Pipe &amp; Son</span><span className="flex gap-[2.4cqw]"><span>Prices</span><span>Areas</span><span className="flex items-center gap-[.6cqw]"><Phone style={{ width: '1.4cqw' }} />555 0142</span></span></div>
    <div className="relative px-[4cqw] pt-[3.4cqw]">
      <p className="max-w-[58cqw] font-display text-[6.2cqw] font-semibold leading-[.98] tracking-[-.03em]">Leaking now? We are 40 minutes away.</p>
      <p className="mt-[2cqw] max-w-[44cqw] text-[1.75cqw] leading-snug">Father and daughter, since 1998. You hear the price before we open the toolbox.</p>
      <p className="mt-[2.6cqw] flex items-center gap-[1.8cqw] text-[1.6cqw] font-semibold"><span className="rounded-[.8cqw] bg-[#f2a65a] px-[2.4cqw] py-[1.3cqw] text-[#0a2c33]">Call the van</span><span>or send a photo of the leak</span></p>
    </div>
    <p className="absolute bottom-[2.6cqw] left-[4cqw] flex gap-[3.4cqw] text-[1.45cqw]"><span className="flex items-center gap-[.3cqw]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} fill="#f2a65a" stroke="none" style={{ width: '1.5cqw' }} />)}</span><span>Open until 11 tonight</span><span>No call-out fee</span></p>
  </div>
);

/* Two versions of one site on top of each other. Drag, or use the arrow keys, to wipe between them.
   Real pairs come from Portfolio > a project > "Old website screenshot". */
export default function BeforeAfter({ projects = [] }) {
  const pairs = projects.filter((p) => p.beforeImage && p.scrollImage).slice(0, 6);
  const [k, setK] = useState(0); const [x, setX] = useState(52); const now = pairs[k];
  return (
    <div>
      {pairs.length > 1 && <div className="mb-5 flex flex-wrap gap-2">{pairs.map((p, i) => <button key={p.slug} type="button" aria-pressed={i === k} onClick={() => { setK(i); setX(52); }} className={cn('rounded-lg px-4 py-2.5 font-medium transition-colors', i === k ? 'bg-signal text-white' : 'bg-raised text-ink hover:bg-line')}>{p.title}</button>)}</div>}
      <div className="ba relative overflow-hidden rounded-2xl bg-raised" style={{ '--x': `${x}%` }}>
        <div className="ba-side">{now ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={cropped(now.scrollImage, 1400, 788)} alt={`${now.title} after our redesign`} loading="lazy" /> : <New />}</div>
        <div className="ba-side ba-old">{now ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={cropped(now.beforeImage, 1400, 788)} alt={`${now.title} before`} loading="lazy" /> : <Old />}</div>
        <span className="ba-tag left-4">Before</span><span className="ba-tag right-4">After</span>
        <span className="ba-line" aria-hidden="true"><i>‹ ›</i></span>
        <input type="range" min="0" max="100" value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Drag to compare the old and the new website" className="ba-range" />
      </div>
      <p className="mt-4 text-muted">{now ? <>{now.beforeNote || 'The same business, before and after we rebuilt the site.'} <Link href={`/portfolio/${now.slug}`} className="font-semibold text-signal hover:underline">Read about {now.title}</Link></> : 'An example we drew: the same plumber and the same facts, written and laid out twice.'}</p>
    </div>
  );
}
