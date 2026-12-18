'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

/* A scripted conversation, so it answers at once and costs nothing. The visitor plays the customer and the owner's screen fills in beside it. */
const STEPS = {
  start: { say: 'Hi, this is Fringe Salon. We are closed right now, but I can help you book. What do you need?', ask: [['Can I come in on Saturday?', 'saturday'], ['How much is a colour?', 'price'], ['Do you cut curly hair?', 'curly']] },
  price: { say: 'A full colour is $95 and takes two hours. Short hair is $75. Would you like to see free times this Saturday?', note: 'Asked about: full colour', ask: [['Yes, show me', 'saturday'], ['I would rather talk to someone', 'person']] },
  curly: { say: 'Yes. Mina cuts curls dry, so you see the shape as it happens. She works Thursday to Saturday. Shall I look at Saturday?', note: 'Asked about: curly cut with Mina', ask: [['Saturday is good', 'saturday'], ['I would rather talk to someone', 'person']] },
  saturday: { say: 'Saturday has three openings left. Which one suits you?', note: 'Wants: Saturday', ask: [['9:30', 'booked', '9:30'], ['13:00', 'booked', '13:00'], ['15:30', 'booked', '15:30']] },
  booked: { say: 'Done. You are in for Saturday at {slot}. I will send a reminder the evening before, and you can move it by replying here.', note: 'Reminder set for Friday, 6 pm' },
  person: { say: 'Of course. Mina will call you when we open at nine. I have passed on what you asked, so you will not have to repeat it.', note: 'Call back at 9:00, customer asked for a person' },
};
const DAY = [['9:30', null], ['11:00', 'Jon, beard and cut'], ['13:00', null], ['14:00', 'Priya, highlights'], ['15:30', null]];

export default function AssistantDemo() {
  const [log, setLog] = useState([{ bot: true, t: STEPS.start.say }]); const [at, setAt] = useState('start');
  const [slot, setSlot] = useState(''); const [notes, setNotes] = useState([]); const [busy, setBusy] = useState(false);
  const box = useRef(null); const timer = useRef(null);
  useEffect(() => { const b = box.current; if (b) b.scrollTop = b.scrollHeight; }, [log, busy]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const reset = () => { clearTimeout(timer.current); setLog([{ bot: true, t: STEPS.start.say }]); setAt('start'); setSlot(''); setNotes([]); setBusy(false); };
  const pick = ([t, next, s]) => {
    if (busy) return;
    setLog((l) => [...l, { t }]); setBusy(true);
    timer.current = setTimeout(() => {
      const n = STEPS[next]; if (s) setSlot(s);
      setLog((l) => [...l, { bot: true, t: n.say.replace('{slot}', s || '') }]); setAt(next); if (n.note) setNotes((x) => [...x, n.note]); setBusy(false);
    }, 850);
  };
  const ask = STEPS[at].ask;
  return (
    <div className="grid overflow-hidden rounded-2xl lg:grid-cols-[1.15fr_1fr]">
      <div className="flex h-[34rem] flex-col bg-raised">
        <div className="flex items-center justify-between gap-4 px-6 pt-5 font-medium text-ink"><span>What your customer sees, 10:40 pm</span><button type="button" onClick={reset} className="flex shrink-0 items-center gap-1.5 text-[0.95rem] text-muted hover:text-ink"><RotateCcw size={15} />Start over</button></div>
        <div ref={box} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-6 py-5" aria-live="polite">
          {log.map((m, i) => <p key={i} className={cn('ad-msg w-fit max-w-[84%] rounded-2xl px-4 py-3 leading-snug', m.bot ? 'rounded-bl-sm bg-surface text-ink' : 'ml-auto rounded-br-sm bg-signal text-white')}>{m.t}</p>)}
          {busy && <p className="w-fit rounded-2xl rounded-bl-sm bg-surface px-4 py-3.5" aria-label="Typing"><span className="ad-dots"><i /><i /><i /></span></p>}
        </div>
        <div className="flex min-h-[5.5rem] flex-wrap content-start items-start gap-2 px-6 pb-6">
          {!busy && (ask ? ask.map((a) => <button key={a[0]} type="button" onClick={() => pick(a)} className="rounded-lg bg-signal px-4 py-2.5 text-left font-medium text-white transition hover:brightness-110">{a[0]}</button>)
            : <p className="text-ink">Nobody at the salon touched a phone. <Link href="/services/ai-automation" className="font-semibold text-signal hover:underline">See how we set this up</Link></p>)}
        </div>
      </div>
      <div className="flex flex-col bg-[#160A3E] p-6 text-[#D7CFF0] sm:p-8">
        <p className="font-medium text-white">What you see in the morning</p>
        <p className="mt-5 font-display text-[1.7rem] font-medium text-white">Saturday</p>
        <ul className="mt-3">
          {DAY.map(([t, who]) => { const mine = t === slot; return (
            <li key={t} className={cn('flex items-center gap-5 border-t border-white/15 py-3.5 transition-colors duration-500', mine && 'bg-[#6228EE] px-3 text-white', !who && !mine && 'text-[#AFA4D6]')}><span className="w-12 tabular-nums">{t}</span><span className={cn(mine && 'font-semibold')}>{mine ? 'New customer, booked 10:41 pm' : who || 'Free'}</span></li>
          ); })}
        </ul>
        <div className="mt-auto min-h-[8rem] pt-6">
          <p className="font-medium text-white">Notes from the chat</p>
          <ul className="mt-2.5 space-y-1.5">{notes.length ? notes.map((n, i) => <li key={i} className="ad-msg flex gap-2.5"><Check size={17} className="mt-1 shrink-0 text-[#00CFFF]" />{n}</li>) : <li>Answer as the customer and watch this fill in.</li>}</ul>
        </div>
      </div>
    </div>
  );
}
