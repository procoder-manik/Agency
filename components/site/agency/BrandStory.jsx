import Link from '@/components/site/QuickLink';
import { ArrowRight } from 'lucide-react';
import { STORY } from '@/lib/brand-story';
import { cropped } from '@/lib/img';
import SplitText from '../SplitText';
import CubeBox from './CubeBox';
import StoryEngine from './StoryEngine';

/* What a brand needs, from its first day on, told by the squares of our logo: while the visitor scrolls they leave the hero
   and build one thing after another. All the text is plain HTML, so it reads the same without the 3D.
   services: { slug: { name, price } } from Admin > Services. projects: the client sites shown on the browser. */
export default function BrandStory({ children, services = {}, projects = [], show = true, proof = false }) {
  const steps = show ? STORY : [];
  const shots = projects.filter((p) => /^(https:|\/work-shots\/)/.test(p.scrollImage || '')).slice(0, 4).map((p) => ({ src: cropped(p.scrollImage, 1024, 640), title: p.title, slug: p.slug }));
  return (
    <div data-story data-theme="dark" className="bst bg-base text-body" style={{ '--glow': STORY[0].glow }}>
      <div className="bst-back" aria-hidden="true"><StoryEngine names={['hero', ...steps.map((s) => s.shape)]} shots={shots} /></div>
      <div className="relative z-10">{children}</div>
      {steps.length > 0 && (
        <div className="relative z-10" data-noreveal>
          <nav data-rail aria-label="Steps of the story" className="bst-rail">
            {steps.map((s) => <a key={s.id} href={`#step-${s.id}`} data-mark aria-label={s.name} style={{ '--c': s.glow }}><span>{s.name}</span><i /></a>)}
          </nav>
          {steps.map((s) => {
            const list = (s.services || []).filter((x) => services[x]).slice(0, 3);
            return (
              <section key={s.id} id={`step-${s.id}`} data-beat={s.id} data-glow={s.glow} aria-labelledby={`step-${s.id}-h`} className="bst-beat">
                <div className="bst-view shell">
                  <div data-panel className="bst-panel">
                    <h2 id={`step-${s.id}-h`}>
                      <span className="bst-name"><i style={{ background: s.glow }} />{s.name}</span>
                      <span className="bst-title"><SplitText text={s.title} /></span>
                    </h2>
                    <p data-row className="bst-text">{s.text}{s.id === 'website' && shots.length > 0 && <span className="bst-real"> The one on the screen is real: <Link data-shot href={`/portfolio/${shots[0].slug}`} className="bst-link">{shots[0].title}</Link>.</span>}</p>
                    {s.need && <p data-row className="bst-need"><b>{s.needLabel || 'You need this when'}</b> {s.need}</p>}
                    {proof && s.proof && <p data-row className="bst-proof">{s.proof.text} <Link href={s.proof.href} className="bst-link">{s.proof.label}</Link></p>}
                    {list.length > 0 && (
                      <ul className="bst-list">
                        {list.map((x) => <li key={x} data-row><Link href={`/services/${x}`} className="group"><span>{services[x].name}</span><em>{services[x].price}</em><ArrowRight size={18} aria-hidden="true" /></Link></li>)}
                      </ul>
                    )}
                    {s.links && <div data-row className="mt-7 flex flex-wrap gap-3">{s.links.map((l, i) => <Link key={l.href} href={l.href} className={i ? 'btn-ghost' : 'btn bg-white text-[#160A3E] hover:bg-[#E9E2FF]'}>{l.label}</Link>)}</div>}
                  </div>
                  {s.shape !== 'field' && <CubeBox shape={s.shape} className="bst-art" />}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
