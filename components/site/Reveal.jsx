'use client';
import { motion } from 'framer-motion';

/* Fades a section in as it scrolls into view. Visitors who prefer reduced motion see it at once: the .reveal rule in
   globals.css does that, so the server and the browser render the same markup and nothing can stay hidden. */
export default function Reveal({ children, delay = 0, className = '', y = 24 }) {
  return (
    <motion.div className={`reveal ${className}`} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
