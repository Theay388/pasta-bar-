'use client';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ResolvedPhoto } from '@/lib/photos';
import { Draft, Eyebrow, PhotoFrame, Reveal } from './ui';
import { SplitTitle } from './motion';

export default function Gallery({ items }: { items: (ResolvedPhoto & { h: number })[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, close, step]);

  return (
    <section id="galerie" className="pb-24 md:pb-28">
      <div className="container-x">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal><Eyebrow>Galerie</Eyebrow><SplitTitle className="h-section mt-3" text="Einblicke bei Gianni" /></Reveal>
          <Draft>Archivbilder werden als „Beispielbild“ gekennzeichnet</Draft>
        </div>
        <div className="mt-12 columns-2 gap-3 sm:gap-[18px] lg:columns-4">
          {items.map((p, i) => (
            <motion.div key={p.file} className="mb-3 break-inside-avoid sm:mb-[18px]"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.3 }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: false, margin: '-40px' }} transition={{ duration: 1.0, delay: (i % 4) * 0.1, ease: [0.76, 0, 0.24, 1] }}>
              <button onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-[18px] text-left" aria-label={`${p.alt} vergrößern`}>
                <motion.div layoutId={`g-${p.file}`} style={{ ['--h' as string]: p.h }} className="h-[calc(var(--h)*0.55px)] overflow-hidden rounded-[18px] sm:h-[calc(var(--h)*1px)]">
                  <PhotoFrame photo={p} compact sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="h-full w-full rounded-[18px] transition-transform duration-700 group-hover:scale-[1.03]" />
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={items[open].alt}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-deep/90 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div layoutId={`g-${items[open].file}`} className="relative aspect-[3/2] w-full max-w-5xl overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
              <PhotoFrame photo={items[open]} sizes="90vw" className="h-full w-full" />
            </motion.div>
            <button onClick={close} aria-label="Schließen" className="absolute right-5 top-5 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20"><X className="h-5 w-5" /></button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Vorheriges Foto" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20 sm:left-6"><ChevronLeft className="h-6 w-6" /></button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Nächstes Foto" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20 sm:right-6"><ChevronRight className="h-6 w-6" /></button>
            <p className="absolute bottom-6 left-0 right-0 text-center font-serif italic text-cream/85">{items[open].alt} · {open + 1}/{items.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
