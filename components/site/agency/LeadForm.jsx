'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { track } from '@/lib/track';

/* Name and email on one line. What the visitor did in the section above travels along as the message. */
export default function LeadForm({ message, subject, button = 'Send', done = 'Sent. We reply within one working day.', note }) {
  const [s, setS] = useState({ at: 'idle', error: '' });
  async function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)); setS({ at: 'busy', error: '' });
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, subject, message, pageUrl: window.location.href }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'It did not send. Please try again.');
      setS({ at: 'sent', error: '' }); track('generate_lead', { method: subject });
    } catch (err) { setS({ at: 'idle', error: err.message || 'It did not send. Please try again.' }); }
  }
  if (s.at === 'sent') return <p role="status" className="flex items-center gap-2.5 text-[1.1rem] font-medium text-ink"><Check size={20} className="text-good" />{done}</p>;
  return (
    <form onSubmit={submit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-2.5 sm:grid-cols-[1fr_1.3fr_auto]">
        <input name="name" required autoComplete="name" aria-label="Your name" placeholder="Your name" className="field" />
        <input name="email" type="email" required autoComplete="email" aria-label="Your email" placeholder="Your email" className="field" />
        <button className="btn-primary" disabled={s.at === 'busy'}>{s.at === 'busy' ? 'Sending…' : button}</button>
      </div>
      {s.error && <p role="alert" className="mt-3 text-bad">{s.error}</p>}
      {note && <p className="mt-3 text-[0.95rem] text-muted">{note}</p>}
    </form>
  );
}
