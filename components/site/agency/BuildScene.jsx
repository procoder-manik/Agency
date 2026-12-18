'use client';
import { useEffect, useRef, useState } from 'react';
import { cropped } from '@/lib/img';
import { cn } from '@/lib/utils';

const PX = ['#00CFFF', '#4B5BFF', '#8B45FF', '#E04BFF'];

/* A website coming together while the visitor scrolls: notes, then grey boxes, then the finished client site, then the site in use.
   The words come from Home page texts > Process; the finished site is a real project. */
export default function BuildScene({ heading, steps = [], project }) {
  const [k, setK] = useState(0); const list = useRef(null);
  const shot = project?.scrollImage ? cropped(project.scrollImage, 1200, 780) : '';
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setK(Number(e.target.dataset.k)); }), { rootMargin: '-55% 0px -40% 0px' });
    list.current?.querySelectorAll('[data-k]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);
  const stage = Math.min(3, k);
  return (
    <div className="shell">
      <h2 className="h-section max-w-[16ch]">{heading}</h2>
      <div className="mt-10 grid gap-x-16 lg:mt-0 lg:grid-cols-[1.35fr_1fr]">
        <div className="sticky top-[4.6rem] z-10 self-start bg-base pb-6 pt-3 lg:top-[max(6rem,calc(50vh-290px))] lg:z-0 lg:py-6">
          <div className="bs-frame" role="img" aria-label="Illustration: a website being planned, designed, launched and looked after">
            <div className="flex items-center gap-2 bg-raised px-4 py-3">{PX.map((c, i) => <span key={c} className="h-2.5 w-2.5 rounded-[2px] transition-colors duration-500" style={{ background: i <= stage ? c : 'rgb(var(--line))' }} />)}<span className="ml-3 truncate text-[0.85rem] text-muted">{['notes from the call', 'layout, version two', 'private preview', project?.title || 'live site'][stage]}</span></div>
            <div className="relative aspect-[16/10] overflow-hidden bg-white text-[#160A3E]">
              <div className={cn('bs-layer p-[6%]', stage === 0 && 'is-on')}>
                {['Who calls you today, and why?', 'What do they ask first?', 'Which jobs do you want more of?', 'What should be different in a year?'].map((q, i) => <p key={q} className="bs-note" style={{ '--i': i }}>{q}</p>)}
              </div>
              <div className={cn('bs-layer bs-wire', stage === 1 && 'is-on')}>{Array.from({ length: 10 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
              <div className={cn('bs-layer', stage >= 2 && 'is-on', 'bs-live')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shot && <img src={shot} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />}
              </div>
              <div className={cn('bs-layer grid items-end p-[4%]', stage === 3 && 'is-on')}>
                <div className="bs-care rounded-xl bg-[#160A3E] p-4 text-white sm:p-5">
                  {['Backup finished', 'Software updated', 'Forms tested', 'New page published'].map((x, i) => <p key={x} className="flex items-center gap-2.5 py-1 text-[0.8rem] sm:text-[0.95rem]"><span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: PX[i] }} />{x}</p>)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <ol ref={list} data-noreveal className="lg:pb-[10vh]">
          {steps.map((s, i) => (
            <li key={s.title} data-k={i} className="flex min-h-[46vh] flex-col justify-center lg:min-h-[70vh]">
              <div className={cn('transition-opacity duration-500', i === k ? 'opacity-100' : 'opacity-35')}>
                <h3 className="text-[clamp(1.7rem,2.8vw,2.5rem)] font-medium">{i + 1}. {s.title}</h3>
                <p className="mt-4 max-w-md text-[1.15rem] leading-relaxed">{s.body}</p>
                {s.time && <p className="mt-4 text-muted">{s.time}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
