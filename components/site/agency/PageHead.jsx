import PixelField from './PixelField';

/* The opening of every inner page: deep violet, a large title and the logo's pixels in the corner. */
export default function PageHead({ title, intro, children, aside }) {
  return (
    <header data-theme="dark" className="relative overflow-hidden bg-base text-body">
      <PixelField className="pxf-corner" />
      <div className="shell relative pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className={aside ? 'grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]' : undefined}>
          <div>
            <h1 className="h-display max-w-[14ch]">{title}</h1>
            {intro && <p className="mt-7 max-w-2xl text-xl leading-relaxed">{intro}</p>}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </header>
  );
}
