'use client';
import { useState } from 'react';
import { Languages, Loader2 } from 'lucide-react';
import { splitForTranslation } from '@/lib/translate-split';

/* Fills the Bangla title, excerpt and content from the English ones, piece by piece. */
export default function TranslateBn({ doc, setDoc }) {
  const [busy, setBusy] = useState(''); const [msg, setMsg] = useState('');
  const call = async (text, kind) => {
    const r = await fetch('/api/admin/ai/translate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, kind }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'The translation did not finish. Try again.');
    return j.text;
  };
  const run = async () => {
    if (doc.bn?.content?.trim() && !window.confirm('Replace the Bangla text that is here now?')) return;
    setMsg('');
    try {
      const parts = splitForTranslation(doc.content); const done = [];
      setBusy('Title and excerpt');
      const title = await call(doc.title, 'title'); const excerpt = doc.excerpt ? await call(doc.excerpt, 'excerpt') : '';
      for (let i = 0; i < parts.length; i += 1) { setBusy(`Part ${i + 1} of ${parts.length}`); done.push(await call(parts[i], 'content')); }
      setDoc({ ...doc, bn: { title, excerpt, content: done.join('\n\n') } });
      setMsg('Translated. Read it through, then save.');
    } catch (e) { setMsg(e.message); }
    setBusy('');
  };
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-raised/40 p-5">
      <div className="min-w-0 flex-1 text-sm text-body"><p className="font-semibold text-ink">Bangla version</p><p className="mt-1">New posts get one by themselves after you publish, when an AI key is saved. You can also make it now, or write it yourself below.</p>{msg && <p className="mt-2 font-medium text-ink" role="status">{msg}</p>}</div>
      <button type="button" onClick={run} disabled={!!busy || !doc.title || !doc.content} className="btn-primary btn-sm">{busy ? <Loader2 size={14} className="animate-spin" /> : <Languages size={14} />}{busy || 'Translate to Bangla'}</button>
    </div>
  );
}
