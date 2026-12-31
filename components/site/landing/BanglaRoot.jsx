'use client';
import { Noto_Sans_Bengali } from 'next/font/google';
import { cn } from '@/lib/utils';

const bengali = Noto_Sans_Bengali({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-bn' });

/* The outside of a Bangla landing page: brings the Bangla letters. */
export default function BanglaRoot({ className, ...rest }) {
  return <div className={cn(className, bengali.variable)} {...rest} />;
}
