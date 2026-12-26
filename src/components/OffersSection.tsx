import { ArrowRight } from 'lucide-react';
import { OFFERS, euro } from '@/content/site';
import type { ResolvedPhoto } from '@/lib/photos';
import { Draft, Eyebrow, PhotoFrame, Reveal } from './ui';
import { SplitTitle, Tilt } from './motion';

export default function OffersSection({ weekly, catering }: { weekly: ResolvedPhoto; catering: ResolvedPhoto }) {
  const { lunch, weekly: w, occasions } = OFFERS;
  return (
    <section id="angebote" className="relative overflow-hidden bg-forest py-24 text-cream md:py-28">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <Reveal className="text-center">
          <Eyebrow light center>Angebote</Eyebrow>
          <SplitTitle className="h-section mt-3 !text-cream" text="Unsere Angebote" />
          <p className="mt-3 font-serif text-xl italic text-[#E9D9C2]">Guter Geschmack muss nicht teuer sein.</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_1.2fr_1fr]">
          <Reveal delay={0} className="flex">
            <Tilt className="flex w-full rounded-[24px]">
            <article className="flex w-full flex-col rounded-[24px] bg-orange p-8 text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em]">{lunch.kicker}</p>
              <h3 className="mt-3 font-serif text-[40px] leading-[1.05]">{lunch.title}</h3>
              <p className="mt-3 text-white/90">{lunch.text}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {lunch.prices.map((p) => (
                  <div key={p.label} className="relative rounded-2xl bg-white/15 px-4 py-4 text-[13px] leading-snug">
                    {p.badge && <span className="absolute -top-2.5 left-3 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-orange-deep">{p.badge}</span>}
                    <span className="block">{p.label}</span><span className="mt-1 block font-serif text-[42px] leading-none">{euro(p.price).replace(',00', '')}</span>
                  </div>
                ))}
              </div>
              <details className="group mt-5 text-[14px]">
                <summary className="cursor-pointer list-none underline decoration-white/50 underline-offset-4 hover:decoration-white">{lunch.choicesTitle} …</summary>
                <ul className="mt-3 grid grid-cols-1 gap-1 text-white/90">{lunch.choices.map((c) => <li key={c}>· {c}</li>)}</ul>
              </details>
              <div className="mt-auto pt-6"><Draft light>Neue Preise (Dez. 2026) – Getränkeauswahl bitte bestätigen</Draft></div>
            </article>
            </Tilt>
          </Reveal>

          <Reveal delay={0.12} className="flex">
            <Tilt className="flex w-full rounded-[24px]">
            <article className="group flex w-full flex-col overflow-hidden rounded-[24px] bg-cream text-charcoal shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
              <div className="relative">
                <PhotoFrame photo={weekly} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[16/10]" />
                <span className="absolute left-5 top-5 rounded-full bg-orange px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white">{w.badge}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-[32px] leading-tight text-forest">{w.title}</h3>
                <p className="mt-2 text-charcoal/65">{w.text}</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  {w.price != null && <span className="font-serif text-[32px] text-orange-deep">{euro(w.price)}</span>}
                  <a href="#reservierung" className="btn btn-forest !py-2.5">Reservieren</a>
                </div>
              </div>
            </article>
            </Tilt>
          </Reveal>

          <Reveal delay={0.24} className="flex">
            <Tilt className="flex w-full rounded-[24px]">
            <article className="flex w-full flex-col rounded-[24px] border border-[#F2A26B]/35 bg-forest-deep p-8">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#F2A26B]">{occasions.kicker}</p>
              <h3 className="mt-3 font-serif text-[40px] leading-[1.05]">{occasions.title}</h3>
              <p className="mt-3 text-cream/80">{occasions.text}</p>
              <PhotoFrame photo={catering} dark compact sizes="(min-width:1024px) 30vw, 100vw" className="my-6 aspect-[16/9] rounded-2xl" />
              <a href="#reservierung" data-anfrage="catering" className="btn btn-orange group mt-auto self-start">{occasions.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
            </article>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
