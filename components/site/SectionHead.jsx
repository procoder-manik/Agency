import { cn } from '@/lib/utils';
import SplitText from './SplitText';
export default function SectionHead({ title, intro, children, className, as: H = 'h2' }) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mb-14', className)}>
      <div className="max-w-3xl">
        <H className="h-section"><SplitText text={title} /></H>
        {intro && <p className="lede mt-5">{intro}</p>}
      </div>
      {children}
    </div>
  );
}
