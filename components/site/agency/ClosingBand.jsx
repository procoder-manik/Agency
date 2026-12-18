import Link from 'next/link';
import PixelField from './PixelField';

/* The last panel of a page: one sentence, one or two ways to answer it. Runs straight into the footer. */
export default function ClosingBand({ heading, text, label = 'Book a free call', href = '/contact', second, big, children }) {
  return (
    <section id="contact" data-theme="dark" className="relative overflow-hidden bg-base text-body">
      <PixelField from="right" density={big ? 0.75 : 0.5} />
      <div className={`shell relative grid items-end gap-12 ${big ? 'py-28 sm:py-40' : 'py-20 sm:py-28'} lg:grid-cols-[1.5fr_1fr]`}>
        <div>
          <h2 className={`${big ? 'h-display' : 'h-section'} max-w-[14ch]`}>{heading}</h2>
          {text && <p className="mt-7 max-w-xl text-xl leading-relaxed">{text}</p>}
        </div>
        <div className="flex w-full flex-col gap-3 sm:max-w-sm lg:justify-self-end">
          <Link href={href} className="btn bg-white !px-8 !py-5 !text-[1.1rem] text-[#160A3E] hover:bg-[#E9E2FF]">{label}</Link>
          {second && <Link href={second.href} className="btn-ghost !bg-base !px-8 !py-5 !text-[1.1rem] hover:!bg-raised">{second.label}</Link>}
          {children}
        </div>
      </div>
    </section>
  );
}
