import PixelField from './PixelField';
import CubeBox from './CubeBox';
import { Crumbs } from './Story';

/* The opening of every inner page: deep violet, a large title and, beside it, the 3D shape that stands for the page.
   shape: a name from story/shapes.js; shots: client sites for the shape "browser". crumbs: the way back, above the title.
   tail: room at the bottom for a picture that stands half on the head and half on the page (.head-tail). */
export default function PageHead({ title, intro, children, aside, shape, shots, crumbs, tail }) {
  const long = typeof title === 'string' && title.length > 24;
  return (
    <header data-theme="dark" className="page-head relative overflow-hidden bg-base text-body" data-cube-shots={shots?.length ? JSON.stringify(shots) : undefined}>
      <PixelField className="pxf-corner" density={shape ? 0.32 : 0.5} />
      <div className={`shell relative pt-32 sm:pt-40 ${tail ? 'has-tail' : 'pb-14 sm:pb-20'} ${shape ? 'head-grid' : ''}`}>
        <div className={aside && !shape ? 'grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]' : 'min-w-0'}>
          <div>
            {crumbs && <Crumbs items={crumbs} />}
            <h1 data-pitch-h="1" className={long ? 'h-long' : 'h-display max-w-[14ch]'}>{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:mt-7 sm:text-xl">{intro}</p>}
          </div>
          {aside && <div className={shape ? 'mt-10' : undefined}>{aside}</div>}
          {shape && children}
        </div>
        {shape ? <CubeBox shape={shape} eager className="head-cube" /> : children}
      </div>
    </header>
  );
}
