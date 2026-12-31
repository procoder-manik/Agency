'use client';
import dynamic from 'next/dynamic';

/* Parts that only some landing pages have. They bring an animation library or a font, and every page made in the admin shares
   its code with the landing pages, so each part is fetched only where it is shown. The text is in the HTML as before. */
export const StepsTimeline = dynamic(() => import('./StepsTimeline'));
export const MeetingDemo = dynamic(() => import('./MeetingDemo'));
export const BanglaRoot = dynamic(() => import('./BanglaRoot'));
