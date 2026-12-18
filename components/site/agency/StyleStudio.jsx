'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import LeadForm from './LeadForm';

const KINDS = {
  Restaurant: { name: 'Olive & Ash', h: ['Dinner starts when the fire does', 'Cooked over wood. Eaten slowly.', 'Come hungry, bring everyone'], s: 'Open Wednesday to Sunday. Walk in, or keep a table.', b: 'Book a table', i: ['Menu', 'Private rooms', 'Find us'], a: 'M50 8A42 42 0 1 0 50 92A42 42 0 1 0 50 8ZM50 24A26 26 0 1 1 50 76A26 26 0 1 1 50 24Z' },
  Clinic: { name: 'Elm Street Clinic', h: ['Time to listen, then to treat', 'Seen today. Not next month.', 'Good morning. How can we help?'], s: 'Same-day appointments and a doctor who knows your name.', b: 'Book a visit', i: ['Doctors', 'Prices', 'First visit'], a: 'M36 8H64V36H92V64H64V92H36V64H8V36H36Z' },
  'Home services': { name: 'Harbor Roofing', h: ['A dry house, done properly', 'Roof leaking? We are on it.', 'We fix it, you stay dry'], s: 'Free inspection, a written price and photos of the finished work.', b: 'Get a price', i: ['Repairs', 'New roofs', 'Our work'], a: 'M50 10L94 48H80V90H58V62H42V90H20V48H6Z' },
  Shop: { name: 'Wren Ceramics', h: ['Made by hand, used every day', 'Mugs worth getting up for', 'Pick a favourite, we wrap it'], s: 'Small batches, posted on Tuesdays and Fridays.', b: 'See the shop', i: ['New in', 'Gifts', 'Delivery'], a: 'M18 22H70V36H78Q94 36 94 52T78 68H69Q64 88 44 88T18 60ZM71 47V57H77Q82 57 82 52T77 47Z' },
  Consultant: { name: 'Marlow Advisory', h: ['Clear numbers, calmer decisions', 'Stop guessing. Start planning.', 'Let us make sense of it together'], s: 'Accounts, tax and a plan you can read in five minutes.', b: 'Book a call', i: ['What we do', 'Fees', 'About'], a: 'M10 58H30V90H10ZM40 36H60V90H40ZM70 10H90V90H70Z' },
};
const MOODS = ['Calm', 'Bold', 'Friendly'];
const COLORS = [['Forest', '#1F5A44'], ['Cobalt', '#2148D8'], ['Brick', '#B8432F'], ['Plum', '#6B2C6F'], ['Marigold', '#E8A317'], ['Ink', '#1C2230']];
const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return (r * 299 + g * 587 + b * 114) / 1000 > 150; };

function Preview({ kind, mood, color, name }) {
  const k = KINDS[kind]; const m = MOODS.indexOf(mood); const on = light(color) ? '#1a1423' : '#fff'; const title = name.trim() || k.name;
  const look = [
    { bg: '#FCFCFB', ink: '#22252b', head: { fontFamily: 'Georgia, serif', fontWeight: 400, letterSpacing: '-.02em' }, r: 0 },
    { bg: color, ink: on, head: { fontWeight: 700, letterSpacing: '-.045em' }, r: 0 },
    { bg: `color-mix(in srgb, ${color} 13%, #fff)`, ink: '#241f2e', head: { fontWeight: 600, letterSpacing: '-.025em' }, r: '99px' },
  ][m];
  const btn = m === 1 ? { background: on, color: on === '#fff' ? color : '#fff' } : { background: color, color: on };
  return (
    <div className="st-page relative overflow-hidden transition-colors duration-500" style={{ background: look.bg, color: look.ink }}>
      <div className="relative z-10 flex items-center justify-between px-[4.5cqw] py-[2.6cqw] text-[max(11px,1.7cqw)] font-semibold"><span className="text-[max(13px,2.4cqw)]" style={look.head}>{title}</span><span className="hidden gap-[3cqw] sm:flex">{k.i.map((x) => <span key={x}>{x}</span>)}</span></div>
      <div className={cn('relative z-10 px-[4.5cqw]', ['pt-[7cqw]', 'pt-[3cqw]', 'pt-[5cqw]'][m])}>
        <p className={cn('font-display', ['max-w-[52cqw] text-[6.2cqw] leading-[1.06]', 'max-w-[80cqw] text-[10.4cqw] leading-[.9]', 'max-w-[54cqw] text-[7.2cqw] leading-none'][m])} style={look.head}>{k.h[m]}</p>
        <p className="mt-[2.4cqw] max-w-[48cqw] text-[max(12px,1.9cqw)] leading-snug">{k.s}</p>
        <span className="mt-[3cqw] inline-block px-[3cqw] py-[1.5cqw] text-[max(12px,1.8cqw)] font-semibold" style={{ ...btn, borderRadius: look.r }}>{k.b}</span>
      </div>
      <div className={cn('absolute transition-all duration-700 ease-out', ['bottom-[9cqw] right-[7cqw] w-[26cqw]', '-bottom-[12cqw] -right-[8cqw] w-[58cqw]', 'bottom-[8cqw] right-[6cqw] w-[29cqw] rotate-6'][m])} style={{ aspectRatio: 1 }}>
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true"><path d={k.a} fillRule="evenodd" fill={m === 1 ? on : color} opacity={m === 1 ? 0.16 : 1} /></svg>
      </div>
    </div>
  );
}

/* Four choices, and a first page answers at once. Meant to start a conversation, not to replace a design. */
export default function StyleStudio() {
  const [kind, setKind] = useState('Restaurant'); const [mood, setMood] = useState('Bold'); const [color, setColor] = useState('#2148D8'); const [name, setName] = useState('');
  const chip = (on) => cn('rounded-lg px-4 py-2.5 font-medium transition-colors duration-200', on ? 'bg-signal text-white' : 'bg-raised text-ink hover:bg-line');
  const label = COLORS.find(([, c]) => c === color)?.[0] || 'their own';
  const address = (name.trim() || KINDS[kind].name).toLowerCase().replace(/&/g, 'and').replace(/[^\p{L}\p{N}]+/gu, '') || 'yourbusiness';
  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.75fr]">
      <div className="space-y-7">
        <div><label htmlFor="st-name" className="mb-2.5 block font-medium text-ink">Business name</label><input id="st-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 28))} placeholder={KINDS[kind].name} className="field" autoComplete="organization" /></div>
        <fieldset><legend className="mb-2.5 font-medium text-ink">What kind of business?</legend><div className="flex flex-wrap gap-2">{Object.keys(KINDS).map((x) => <button key={x} type="button" aria-pressed={x === kind} onClick={() => setKind(x)} className={chip(x === kind)}>{x}</button>)}</div></fieldset>
        <fieldset><legend className="mb-2.5 font-medium text-ink">How should it feel?</legend><div className="flex flex-wrap gap-2">{MOODS.map((x) => <button key={x} type="button" aria-pressed={x === mood} onClick={() => setMood(x)} className={chip(x === mood)}>{x}</button>)}</div></fieldset>
        <fieldset><legend className="mb-2.5 font-medium text-ink">Your colour</legend><div className="flex flex-wrap items-center gap-2.5">
          {COLORS.map(([n, c]) => <button key={c} type="button" aria-label={n} aria-pressed={c === color} onClick={() => setColor(c)} className={cn('h-11 w-11 rounded-lg transition', c === color ? 'ring-2 ring-ink ring-offset-2 ring-offset-base' : 'hover:scale-105')} style={{ background: c }} />)}
          <label className="relative grid h-11 cursor-pointer place-items-center rounded-lg bg-raised px-3.5 font-medium text-ink hover:bg-line">Your own<input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" /></label>
        </div></fieldset>
      </div>
      <div>
        <div className="st-frame overflow-hidden rounded-2xl border border-line bg-raised">
          <div className="flex items-center gap-2 px-4 py-3" aria-hidden="true">{['#00CFFF', '#6228EE', '#E04BFF'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />)}<span className="ml-3 truncate text-[0.9rem] text-muted">{address}.com</span></div>
          <Preview kind={kind} mood={mood} color={color} name={name} />
        </div>
        <div className="mt-7"><p className="mb-3 text-[1.1rem] text-ink">Like the direction? Send it to us and we start from here.</p>
          <LeadForm subject="Style picked on the home page" button="Send my style" message={`Style picked on the home page.\nBusiness: ${name.trim() || '(no name given)'}\nType: ${kind}\nFeel: ${mood}\nColour: ${label} (${color})`} /></div>
      </div>
    </div>
  );
}
