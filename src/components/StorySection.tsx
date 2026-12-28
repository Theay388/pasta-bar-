import { ArrowRight } from 'lucide-react';
import type { ResolvedPhoto } from '@/lib/photos';
import { STORY } from '@/content/site';
import { Eyebrow, PhotoFrame, Reveal } from './ui';
import { CountUp, Parallax, SplitTitle } from './motion';

export default function StorySection({ gianni, regal }: { gianni: ResolvedPhoto; regal: ResolvedPhoto }) {
  return (
    <section id="ueber-uns" className="py-24 md:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative h-[440px] sm:h-[560px]">
          <Parallax offset={30} className="absolute left-0 top-0 h-[85%] w-[78%]"><PhotoFrame photo={gianni} sizes="(min-width:1024px) 40vw, 80vw" className="h-full w-full rounded-[22px] shadow-card" /></Parallax>
          <Parallax offset={-50} className="absolute bottom-0 right-0 z-[1] h-[48%] w-[46%]"><PhotoFrame photo={regal} compact sizes="(min-width:1024px) 22vw, 45vw" className="h-full w-full rounded-[22px] border-[6px] border-cream shadow-lift" /></Parallax>
          <div className="absolute bottom-8 left-0 z-[2] rounded-2xl bg-forest px-6 py-5 text-cream shadow-lift sm:-left-6">
            <span className="block font-serif text-[44px] leading-none text-[#F2A26B]"><CountUp from={1987} to={2004} duration={2} /></span>
            <span className="text-sm">eröffnet im Oktober</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>Über uns</Eyebrow>
          <SplitTitle className="h-section mt-3" text={STORY.title} />
          <p className="mt-7 font-serif text-[clamp(1.3rem,2vw,1.6rem)] italic leading-snug text-forest">{STORY.lead}</p>
          {STORY.paragraphs.map((t) => <p key={t.slice(0, 20)} className="mt-5 text-charcoal/70">{t}</p>)}
          <ol className="mt-8 grid gap-x-6 gap-y-3 border-l-2 border-orange/30 pl-5 sm:grid-cols-2">
            {STORY.timeline.map((t) => (
              <li key={t.year} className="text-[14.5px] leading-snug"><span className="block font-serif text-[22px] leading-none text-orange-deep">{t.year}</span>{t.text}</li>
            ))}
          </ol>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {['Sardische Wurzeln', 'Frische Pasta', 'Italienische Feinkost', 'Persönliche Weinberatung'].map((t) => (
              <li key={t} className="rounded-full border border-charcoal/10 bg-cream-card px-4 py-2 text-sm">{t}</li>
            ))}
          </ul>
          <a href="#reservierung" className="btn btn-forest group mt-9">Besuch uns <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
        </Reveal>
      </div>
    </section>
  );
}
