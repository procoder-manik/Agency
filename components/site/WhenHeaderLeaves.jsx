'use client';
import { useEffect, useState } from 'react';

/* Shows its children only after the element with this id has scrolled out of view (used for the language switch above the sticky contents). */
export default function WhenHeaderLeaves({ targetId, children }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const el = document.getElementById(targetId); if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setGone(!e.isIntersecting), { rootMargin: '-90px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);
  return gone ? <div className="mb-5">{children}</div> : null;
}
