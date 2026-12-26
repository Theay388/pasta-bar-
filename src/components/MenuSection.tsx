'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Wine } from 'lucide-react';
import { MENU, euro, type Dish } from '@/content/site';
import type { ResolvedPhoto } from '@/lib/photos';
import { Draft, Eyebrow, PhotoFrame, Reveal } from './ui';
import { SplitTitle, Tilt } from './motion';

function Price({ dish, className = '' }: { dish: Dish; className?: string }) {
  if (dish.price == null) return null;
  return <span className={`whitespace-nowrap tabular-nums ${className}`}>{dish.priceNote ? `${dish.priceNote} ` : ''}{euro(dish.price)}</span>;
}

export default function MenuSection({ photos }: { photos: Record<string, ResolvedPhoto> }) {
  const [active, setActive] = useState('pasta');
  const reduce = useReducedMotion();
  const cat = MENU.find((c) => c.id === active)!;
  const featured = cat.dishes.filter((d) => d.photo);
  const rest = cat.dishes.filter((d) => !d.photo);

  return (
    <section id="speisekarte" className="py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>Speisekarte</Eyebrow>
            <SplitTitle className="h-section mt-3" text={'Frisch gekocht,\nmit Liebe serviert.'} />
          </Reveal>
          <Draft>Preise von der Tafel (Dez. 2026) – vor Veröffentlichung kurz bestätigen</Draft>
        </div>

        <div role="tablist" aria-label="Kategorien der Speisekarte" className="-mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {MENU.map((c) => (
            <button key={c.id} role="tab" aria-selected={active === c.id} aria-controls="menu-panel" onClick={() => setActive(c.id)}
              className={`relative flex-none rounded-full px-5 py-2.5 text-[14.5px] transition-colors ${active === c.id ? 'text-cream' : 'border border-charcoal/10 bg-cream-card text-charcoal hover:border-forest/40'}`}>
              {active === c.id && <motion.span layoutId="tab-pill" className="absolute inset-0 -z-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="relative">{c.title}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} id="menu-panel" role="tabpanel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }} className="mt-8">
            <p className="mb-8 font-serif text-lg italic text-charcoal/70">{cat.intro}</p>

            {featured.length > 0 && (
              <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((d, i) => (
                  <motion.div key={d.name} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
                  <Tilt className="rounded-xl2">
                  <article className="card group overflow-hidden transition-shadow duration-500 hover:shadow-lift">
                    <PhotoFrame photo={photos[d.photo!]} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/3]" />
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-2xl text-forest">{d.name}</h3>
                        <Price dish={d} className="font-serif text-2xl text-orange-deep" />
                      </div>
                      {d.description && <p className="mt-1.5 text-[14.5px] text-charcoal/65">{d.description}</p>}
                    </div>
                  </article>
                  </Tilt>
                  </motion.div>
                ))}
              </div>
            )}

            {rest.length > 0 ? (
              <ul className="grid gap-x-14 md:grid-cols-2">
                {rest.map((d, i) => (
                  <motion.li key={d.name} initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + 0.04 * i }}
                    className="flex items-baseline gap-3 border-b border-charcoal/10 py-4">
                    <div className="min-w-0">
                      <p className="font-serif text-[19px] text-charcoal">{d.name}</p>
                      {d.description && <p className="text-[13.5px] text-charcoal/60">{d.description}</p>}
                    </div>
                    <span aria-hidden className="mx-1 flex-1 translate-y-[-5px] border-b border-dotted border-[#CDBB9A]" />
                    <Price dish={d} className="font-medium text-orange-deep" />
                  </motion.li>
                ))}
              </ul>
            ) : featured.length === 0 ? (
              <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
                <Wine className="h-8 w-8 text-orange" strokeWidth={1.4} aria-hidden />
                <p className="font-serif text-2xl text-forest">Italienische Weine, Espresso &amp; mehr</p>
                <p className="max-w-md text-charcoal/65">Unsere Getränkekarte finden Sie vor Ort – Gianni berät Sie gern persönlich beim Wein.</p>
                <Draft>Getränkekarte mit Preisen ergänzen</Draft>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 text-center">
          <a href="/speisekarte" className="btn btn-outline group">Unsere vollständige Speisekarte <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
          <p className="mx-auto mt-6 max-w-xl text-[13px] text-charcoal/55">Alle Preise in Euro inkl. gesetzlicher MwSt. Informationen zu Allergenen und Zusatzstoffen erhalten Sie gern bei unserem Personal.</p>
        </div>
      </div>
    </section>
  );
}
