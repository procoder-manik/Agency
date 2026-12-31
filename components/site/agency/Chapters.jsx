import Link from '@/components/site/QuickLink';
import { chaptersOf } from '@/lib/brand-story';
import { fromPrice } from '@/lib/from-price';
import CubeBox from './CubeBox';

export const Arrow = () => <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M5 12h13M12.5 6l6 6-6 6" /></svg>;

/* Every service in its step of the brand story. The 3D cubes take the shape of the step that is on the screen (PageCubes.jsx). */
export default function Chapters({ services }) {
  return chaptersOf(services).map((c, i) => (
    <section key={c.id} id={c.id} data-theme="dark" className="chapter" style={{ '--c': c.glow }}>
      <div className={`shell chapter-grid ${i % 2 ? 'is-flip' : ''}`}>
        <div className="chapter-text">
          <h2 className="h-section">{c.name}</h2>
          <p className="chapter-line">{c.title}</p>
          <p className="mt-4 max-w-xl text-[1.15rem] leading-relaxed">{c.text}</p>
          {c.need && <p className="mt-3 max-w-xl text-[1.05rem]">You need this when <span className="text-ink">{c.need}</span></p>}
          <ul className="bst-list !max-w-none">
            {c.items.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}><span>{s.name}</span><em>{fromPrice(s.from) || 'Custom quote'}</em><Arrow /></Link></li>)}
          </ul>
        </div>
        <div className="chapter-side"><CubeBox shape={c.shape} /></div>
      </div>
    </section>
  ));
}
