'use client';
import Link from '@/components/site/QuickLink';
import { useEffect, useRef, useState } from 'react';
import { Search, Star, Phone, Check, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

/* One enquiry, followed from a search to a booked job. The phone stays in view and changes with the step being read.
   On small screens each step carries its own phone. An illustration, not a real client. */
const STEPS = [
  { t: '9:41 pm', h: 'A pipe bursts. Someone searches.', b: 'They see three names on the map and a few links. Being among them is months of quiet work on your pages, your profile and your reviews.', s: ['SEO', '/services/seo'] },
  { t: '9:41 pm', h: 'Your page opens before they blink.', b: 'It says what you do, where you work and how to reach you, in the first screen. No slider, no pop-up, no waiting.', s: ['Web development', '/services/web-development'] },
  { t: '9:43 pm', h: 'Three fields, one thumb.', b: 'The form asks only what you need to answer properly. The browser fills in half of it.', s: ['Website design', '/services/web-design'] },
  { t: '9:43 pm', h: 'A reply arrives while you are at dinner.', b: 'It confirms the request, asks for a photo and offers a time. You wrote the words once; the system sends them every night.', s: ['AI automation', '/services/ai-automation'] },
  { t: '8:05 am', h: 'You open your phone to a booked job.', b: 'Name, address, photo and time, already in your calendar. The search, the page, the form and the reply did their part.', s: ['Marketing automation', '/services/marketing-automation'] },
];

function Screen({ k }) {
  if (k === 0) return (
    <div className="space-y-3 p-4">
      <div className="flex items-center gap-2 rounded-full border border-[#ddd6f3] px-3.5 py-2.5 text-[13px]"><Search size={14} />plumber near me open now</div>
      <div className="jr-map" />
      {['Your business', 'Another plumber', 'A third one'].map((n, i) => (
        <div key={n} className={cn('rounded-xl p-3', i === 0 ? 'bg-[#EEE8FF] ring-2 ring-[#6228EE]' : 'bg-[#F6F4FB] opacity-60')}>
          <p className="text-[14px] font-semibold">{n}</p>
          <p className="mt-0.5 flex items-center gap-0.5 text-[12px]">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={11} fill={s < 5 - i ? '#D97706' : 'none'} stroke="#D97706" />)}<span className="ml-1.5">{i === 0 ? 'Open now' : 'Closed'}</span></p>
        </div>
      ))}
    </div>
  );
  if (k === 1) return (
    <div>
      <div className="bg-[#160A3E] p-5 pb-7 text-white">
        <p className="text-[12px] font-medium">Your business</p>
        <p className="mt-9 font-display text-[25px] font-medium leading-[1.05]">Burst pipe? We are in your street tonight.</p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-semibold text-[#160A3E]"><Phone size={14} />Call now</span>
      </div>
      <div className="space-y-2.5 p-4">{['Emergency repairs', 'Boilers and heating', 'Bathrooms'].map((x) => <div key={x} className="rounded-xl bg-[#F3F0FC] px-4 py-3.5 text-[14px] font-medium">{x}</div>)}</div>
    </div>
  );
  if (k === 2) return (
    <div className="p-5">
      <p className="font-display text-[22px] font-medium leading-tight">Tell us what happened</p>
      {[['Name', 'Sara Ahmed'], ['Phone', '07700 900123'], ['What is wrong?', 'Water under the kitchen sink, tap will not close']].map(([l, v]) => (
        <div key={l} className="mt-4"><p className="text-[12px] font-medium">{l}</p><p className="mt-1 rounded-lg border border-[#cfc5ee] px-3 py-2.5 text-[13.5px]">{v}</p></div>
      ))}
      <span className="jr-press mt-5 block rounded-lg bg-[#6228EE] py-3 text-center text-[14px] font-semibold text-white">Send my request</span>
      <p className="mt-2 text-center text-[11.5px]">We reply within minutes, day or night.</p>
    </div>
  );
  if (k === 3) return (
    <div className="flex h-full flex-col justify-end gap-2.5 p-4 text-[13.5px] leading-snug">
      <p className="jr-msg mr-8 rounded-2xl rounded-bl-sm bg-[#EEE8FF] p-3.5">Hi Sara, we have your request about the kitchen sink. Can you send a photo of the pipe?</p>
      <p className="jr-msg jr-m2 ml-8 rounded-2xl rounded-br-sm bg-[#6228EE] p-3.5 text-white">Here it is. Is tomorrow morning possible?</p>
      <p className="jr-msg jr-m3 mr-8 rounded-2xl rounded-bl-sm bg-[#EEE8FF] p-3.5">Yes. Pick a time and it is yours:<span className="mt-2.5 flex gap-1.5">{['8:30', '10:00', '11:30'].map((x) => <b key={x} className={cn('rounded-md px-2.5 py-1.5 text-[12.5px]', x === '10:00' ? 'bg-[#6228EE] text-white' : 'bg-white')}>{x}</b>)}</span></p>
    </div>
  );
  return (
    <div className="p-5">
      <p className="text-[13px]">Good morning</p>
      <p className="font-display text-[23px] font-medium leading-tight">One new job today</p>
      <div className="mt-5 rounded-2xl bg-[#160A3E] p-4 text-white">
        <p className="flex items-center gap-2 text-[13px]"><Calendar size={14} />10:00 to 11:00</p>
        <p className="mt-2 text-[17px] font-semibold">Sara Ahmed</p>
        <p className="mt-1 text-[13px] text-white/80">Kitchen sink leak, photo attached</p>
      </div>
      <ul className="mt-5 space-y-3 text-[13.5px]">{['Found you on Google', 'Sent the form at 9:43 pm', 'Replied to in under a minute', 'Booked without a call'].map((x) => <li key={x} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-[#059669]" />{x}</li>)}</ul>
    </div>
  );
}

const PhoneFrame = ({ k, all }) => (
  <div className="jr-phone" role="img" aria-label={`Illustration: ${STEPS[k].h}`}>
    <div aria-hidden="true" className="flex items-center justify-between px-6 pb-1.5 pt-3 text-[12px] font-semibold"><span>{STEPS[k].t.replace(/ [ap]m/, '')}</span><span className="flex gap-[3px]">{[0, 1, 2, 3].map((i) => <i key={i} className="h-2 w-2 rounded-[2px]" style={{ background: ['#00CFFF', '#4B5BFF', '#8B45FF', '#E04BFF'][i] }} />)}</span></div>
    <div aria-hidden="true" className="relative flex-1 overflow-hidden">
      {all ? STEPS.map((_, i) => <div key={i} className={cn('jr-screen', i === k && 'is-on', i < k && 'is-past')}><Screen k={i} /></div>) : <div className="jr-screen is-on"><Screen k={k} /></div>}
    </div>
  </div>
);

export default function Journey({ heading, intro }) {
  const [k, setK] = useState(0); const list = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setK(Number(e.target.dataset.k)); }), { rootMargin: '-48% 0px -48% 0px' });
    list.current?.querySelectorAll('[data-k]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // The section itself goes from night to morning with the story.
  return (
    <section data-theme={k < 4 ? 'dark' : 'light'} className="jr section bg-base text-body"><div className="shell">
      <div className="max-w-3xl"><h2 className="h-section">{heading}</h2>{intro && <p className="lede mt-5">{intro}</p>}</div>
      <div className="mt-12 grid gap-x-20 lg:mt-0 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px] xl:pr-16">
        <ol ref={list} data-noreveal className="lg:pb-[12vh]">
          {STEPS.map((s, i) => (
            <li key={s.h} data-k={i} className="jr-step grid content-center gap-y-8 border-t border-line py-12 first:border-0 lg:min-h-[74vh] lg:border-0 lg:py-0">
              <div className={cn('max-w-xl transition-opacity duration-500', i === k ? 'lg:opacity-100' : (k < 4 ? 'lg:opacity-[.65]' : 'lg:opacity-75'))}>
                <p className="font-display text-[1.3rem] font-medium text-[color:color-mix(in_srgb,rgb(var(--signal))_45%,rgb(var(--ink)))]">{s.t}</p>
                <h3 className="mt-3 text-[clamp(1.8rem,3.4vw,2.9rem)] font-medium leading-[1.05]">{s.h}</h3>
                <p className="mt-5 text-[1.15rem] leading-relaxed">{s.b}</p>
                <p className="mt-5 text-[1.02rem]">Our part: <Link href={s.s[1]} className="font-semibold text-[color:color-mix(in_srgb,rgb(var(--signal))_45%,rgb(var(--ink)))] underline decoration-signal/30 underline-offset-4 hover:decoration-signal">{s.s[0]}</Link></p>
              </div>
              <div className="lg:hidden"><PhoneFrame k={i} /></div>
            </li>
          ))}
        </ol>
        <div className="hidden lg:block"><div className="sticky top-[max(6rem,calc(50vh-330px))] py-6"><PhoneFrame k={k} all /></div></div>
      </div>
    </div></section>
  );
}
