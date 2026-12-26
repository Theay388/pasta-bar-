'use client';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PhotoFrame } from './ui';
import { Magnetic } from './motion';
import type { ResolvedPhoto } from '@/lib/photos';

const words = [['Ein', 'Stück', 'Italien.'], ['Mitten', 'in', 'Berlin.']];

export default function Hero({ photo }: { photo: ResolvedPhoto }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, reduce ? 1.06 : 1.14]);
  let i = 0;

  return (
    <section ref={ref} id="start" className="relative isolate flex min-h-[640px] items-center overflow-hidden text-cream md:h-[100svh] md:max-h-[860px]">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <PhotoFrame photo={photo} dark priority className="h-full w-full max-md:[&>*]:!hidden md:pl-[45%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,43,31,.94)_0%,rgba(15,43,31,.7)_40%,rgba(15,43,31,.05)_72%),linear-gradient(0deg,rgba(15,43,31,.6),transparent_35%)]" />

      <div className="container-x pb-16 pt-32 md:pt-24">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.3 }} className="eyebrow !text-[#F2A26B]">
          Seit 2004 in Berlin
        </motion.span>
        <h1 className="mt-5 max-w-[860px] font-serif text-[clamp(2.9rem,7vw,5.6rem)] font-normal leading-[1.02]">
          {words.map((line, li) => (
            <span key={li} className={`block ${li === 1 ? 'italic text-[#F2A26B]' : ''}`}>
              {line.map((w) => {
                const d = 1.35 + i++ * 0.09;
                return (
                  <span key={w + li} className="inline-block overflow-hidden pb-1 align-bottom">
                    <motion.span className="inline-block" initial={reduce ? { opacity: 0 } : { y: '110%' }} animate={reduce ? { opacity: 1 } : { y: 0 }} transition={{ duration: 0.9, delay: d, ease: [0.2, 0.7, 0.2, 1] }}>
                      {w}&nbsp;
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: reduce ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 2.0 }}>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-cream/85">
            Entdecke frische Pasta, italienische Klassiker und eine Atmosphäre, in der man gerne zusammenkommt.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Magnetic><a href="#speisekarte" className="btn btn-orange group">Speisekarte entdecken <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></a></Magnetic>
            <Magnetic><a href="#reservierung" className="btn btn-ghost">Tisch reservieren</a></Magnetic>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: 2.3, type: 'spring', stiffness: 120, damping: 14 }}
        className="absolute bottom-10 right-6 hidden h-36 w-36 items-center justify-center rounded-full bg-orange text-center text-white shadow-[0_20px_40px_-14px_rgba(0,0,0,.55)] sm:flex md:bottom-16 md:right-[8%]"
        aria-label="Seit 2004 hausgemacht in Berlin"
      >
        <div className="font-serif text-[15px] leading-tight"><span className="block text-[40px] leading-none">2004</span>Hausgemacht<br />in Berlin</div>
      </motion.div>
    </section>
  );
}
