'use client';
import dynamic from 'next/dynamic';

/* A form with all its field types is one of the largest browser parts. Every page made in the admin shares its code, so it is
   fetched only on pages that have a form. The form itself is in the HTML as before. */
export const FormView = dynamic(() => import('../FormView'));
