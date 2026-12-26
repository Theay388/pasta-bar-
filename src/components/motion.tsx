'use client';
/**
 * Motion toolkit for the site.
 * Full animation by default. Visitors whose device asks for reduced motion
 * still get soft fades – just no movement, parallax, tilt or smooth-scroll.
 */
import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion';

/* ---------- smooth scrolling (Lenis) ---------- */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, [reduce]);
  return null;
}

/* ---------- thin orange progress bar at the very top ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-orange" />;
}

/* ---------- intro curtain with the logo (once per visit) ---------- */
export function IntroCurtain() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('gpb-intro') === '1'; sessionStorage.setItem('gpb-intro', '1'); } catch { /* ignore */ }
    if (seen) { setShow(false); return; }
    const t = setTimeout(() => setShow(false), reduce ? 500 : 1500);
    return () => clearTimeout(t);
  }, [reduce]);
  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={show ? { clipPath: 'inset(0 0 0% 0)' } : { clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: reduce ? 0.3 : 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-forest"
    >
      <motion.div initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex flex-col items-center text-cream">
        <span className="font-serif text-6xl italic">Gianni<span className="text-orange">’</span>s</span>
        <span className="mt-2 text-xs font-semibold uppercase tracking-[0.5em] text-cream/70">Pasta-Bar</span>
        <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} className="mt-6 h-[2px] w-24 origin-left bg-orange" />
      </motion.div>
    </motion.div>
  );
}

/* ---------- headings that rise in word by word ---------- */
export function SplitTitle({ text, className = '', as: Tag = 'h2', delay = 0 }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3'; delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: false, margin: '-80px' });
  let i = 0;
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, ' ')}>
      {text.split('\n').map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(' ').map((w, wi) => {
            const d = delay + i++ * 0.07;
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? { opacity: 0 } : { y: '105%', rotate: 3 }}
                  animate={inView ? (reduce ? { opacity: 1 } : { y: 0, rotate: 0 }) : undefined}
                  transition={{ duration: 0.85, delay: d, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {w}{' '}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- card that tilts towards the mouse, with a soft glare ---------- */
export function Tilt({ children, className = '', max = 9 }: { children: React.ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0), gx = useMotionValue(50), gy = useMotionValue(50), go = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 }), sry = useSpring(ry, { stiffness: 220, damping: 18 });
  const glare = useTransform([gx, gy, go] as never, ([x, y, o]: number[]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,${0.35 * o}), transparent 55%)`);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 2 * max); rx.set(-(py - 0.5) * 2 * max); gx.set(px * 100); gy.set(py * 100); go.set(1);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); go.set(0); }}
    >
      {children}
      <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-[inherit]" />
    </motion.div>
  );
}

/* ---------- button that is gently pulled towards the cursor ---------- */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 15 }), y = useSpring(0, { stiffness: 250, damping: 15 });
  if (reduce) return <>{children}</>;
  return (
    <motion.span className="inline-block" style={{ x, y }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

/* ---------- number that counts up when it scrolls into view ---------- */
export function CountUp({ to, from = 0, duration = 1.6, className = '' }: { to: number; from?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : from);
  useEffect(() => {
    if (reduce) { setV(to); return; } if (!inView) { setV(from); return; }
    const c = animate(from, to, { duration, ease: [0.2, 0.7, 0.2, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, reduce, from, to, duration]);
  return <span ref={ref} className={className}>{v}</span>;
}

/* ---------- vertical parallax for an element, tied to scroll ---------- */
export function Parallax({ children, offset = 60, className = '' }: { children: React.ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [offset, -offset]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

/* ---------- endless ticker of dish names ---------- */
export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden bg-orange py-4 text-white" aria-label="Spezialitäten">
      <motion.div className="flex w-max gap-10 whitespace-nowrap font-serif text-[22px] italic"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 32, ease: 'linear', repeat: Infinity }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10" aria-hidden={i >= items.length}>{t}<span className="text-white/60">✦</span></span>
        ))}
      </motion.div>
    </div>
  );
}
