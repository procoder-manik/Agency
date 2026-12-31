import { cn } from '@/lib/utils';

/* A place for one of the 3D shapes. It shows a still picture of the shape at once; when the visitor starts to use the page
   the live cubes take over (PageCubes.jsx). shape: a name from story/shapes.js. */
export default function CubeBox({ shape, className, eager = false }) {
  return (
    <div className={cn('cube', className)} data-cube={shape} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/cubes/${shape}.webp`} srcSet={`/cubes/${shape}-560.webp 560w, /cubes/${shape}.webp 720w`} sizes="(min-width: 1024px) 40rem, 20rem" alt="" width="720" height="620" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    </div>
  );
}
