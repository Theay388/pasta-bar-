'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Phone, Wine } from 'lucide-react';
import { CONTACT, FEINKOST } from '@/content/site';
import type { ResolvedPhoto } from '@/lib/photos';
import { Eyebrow, PhotoFrame, Reveal } from './ui';
import { Magnetic, SplitTitle, Tilt } from './motion';

export default function FeinkostSection({ photos }: { photos: Record<string, ResolvedPhoto> }) {
  const reduce = useReducedMotion();
  return (
    <section id="feinkost" className="relative overflow-hidden bg-cream-deep/60 py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal><Eyebrow>Feinkost</Eyebrow></Reveal>
          <SplitTitle className="h-section mt-3" text={'Italien\nzum Mitnehmen.'} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-charcoal/70">{FEINKOST.intro}</p>
            <ul className="mt-7 space-y-3">
              {FEINKOST.services.map((s, i) => (
                <motion.li key={s} className="flex items-center gap-3"
                  initial={{ opacity: 0, x: reduce ? 0 : -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ delay: 0.25 + i * 0.1 }}>
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-orange text-white"><Check className="h-4 w-4" aria-hidden /></span>
                  <span className="font-medium">{s}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><a href={`tel:${CONTACT.phoneHref}`} className="btn btn-forest"><Phone className="h-4 w-4" aria-hidden />Anrufen & bestellen</a></Magnetic>
              <Magnetic><a href="#reservierung" data-anfrage="catering" className="btn btn-orange">Catering anfragen</a></Magnetic>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {FEINKOST.products.map((p, i) => (
            <motion.div key={p.title}
              className={p.big ? 'col-span-2 sm:col-span-1 sm:row-span-2' : ''}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, margin: '-60px' }} transition={{ duration: 0.75, delay: (i % 3) * 0.12, ease: [0.2, 0.7, 0.2, 1] }}>
              <Tilt className="h-full rounded-[22px]" max={7}>
                <article className="group relative h-full overflow-hidden rounded-[22px] bg-cream-card shadow-card">
                  <PhotoFrame photo={photos[p.photo]} compact={!p.big} sizes="(min-width:1024px) 30vw, 50vw"
                    className={`w-full ${p.big ? 'aspect-[4/5] sm:h-full sm:aspect-auto sm:min-h-[520px]' : 'aspect-[4/3]'}`} />
                  <div className={`${p.big ? 'absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/70 to-transparent p-6 pt-20 text-cream' : 'p-5'}`}>
                    {p.big && <Wine className="mb-2 h-6 w-6 text-[#F2A26B]" strokeWidth={1.5} aria-hidden />}
                    <h3 className={`font-serif ${p.big ? 'text-[30px] text-cream' : 'text-[21px] text-forest'}`}>{p.title}</h3>
                    <p className={`mt-1 text-[14px] ${p.big ? 'text-cream/80' : 'text-charcoal/65'}`}>{p.text}</p>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
