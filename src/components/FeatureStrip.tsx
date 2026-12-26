'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Users, UtensilsCrossed, Wheat } from 'lucide-react';
import { FEATURES } from '@/content/site';

const ICONS = { utensils: UtensilsCrossed, wheat: Wheat, users: Users, heart: Heart } as const;

export default function FeatureStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Was uns ausmacht" className="bg-forest text-cream">
      <div className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.icon];
          return (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className={`group flex items-center gap-4 border-cream/10 py-7 sm:px-5 ${i < 3 ? 'lg:border-r' : ''} ${i < 2 ? 'sm:border-b lg:border-b-0' : ''}`}>
              <motion.span
                initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -120 }} whileInView={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }} viewport={{ once: false }}
                transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.15 + i * 0.12 }}
                className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-[#F2A26B]/60 text-[#F2A26B] transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                <Icon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110" strokeWidth={1.5} aria-hidden />
              </motion.span>
              <div>
                <p className="font-serif text-[19px] leading-snug">{f.title}</p>
                <p className="text-[13.5px] text-cream/70">{f.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
