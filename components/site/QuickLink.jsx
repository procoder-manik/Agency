'use client';
import { useSyncExternalStore } from 'react';
import NextLink from 'next/link';
import { whenUsed } from '@/lib/when-used';

/* Next's link, except that the pages behind the links are fetched ahead only once the visitor starts to use this one.
   Otherwise the first view shares a phone's connection with five other pages. */
let used = false; let waiting = false; const all = new Set();
const subscribe = (fn) => {
  all.add(fn);
  if (!used && !waiting) { waiting = true; whenUsed(() => { used = true; all.forEach((f) => f()); }); }
  return () => all.delete(fn);
};
const now = () => used; const atFirst = () => false;

export default function Link({ prefetch, ...props }) {
  const go = useSyncExternalStore(subscribe, now, atFirst);
  return <NextLink prefetch={go ? prefetch : false} {...props} />;
}
