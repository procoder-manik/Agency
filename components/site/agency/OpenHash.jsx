'use client';
import { useEffect } from 'react';

/* Opens the folded part that the address points at (/pricing#seo) and brings it into view. */
export default function OpenHash() {
  useEffect(() => {
    const go = () => {
      const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (el?.tagName !== 'DETAILS') return;
      el.open = true; el.scrollIntoView();
    };
    go(); window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return null;
}
