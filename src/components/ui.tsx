'use client';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera, Info } from 'lucide-react';
import { DRAFT_MODE } from '@/content/site';
import type { ResolvedPhoto } from '@/lib/photos';

/** Fades and lifts its children into view once, on scroll. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A photo, or – until the file exists in /public/images – a placeholder that names
 * the slot number and the exact file name to use.
 */
export function PhotoFrame({ photo, className = '', sizes = '100vw', priority = false, dark = false, compact = false }: {
  photo: ResolvedPhoto; className?: string; sizes?: string; priority?: boolean; dark?: boolean; compact?: boolean;
}) {
  if (photo.src) {
    return (
      <div className={`${className.includes('absolute') ? '' : 'relative'} overflow-hidden ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
        {photo.stock && <span className="absolute bottom-2 right-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/85">Beispielbild</span>}
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Fotoplatz ${photo.no}: ${photo.alt}`}
      className={`${className.includes('absolute') ? '' : 'relative'} flex flex-col items-center justify-center gap-1 overflow-hidden px-4 text-center ${
        dark ? 'bg-[#263A2F] text-cream/80' : 'bg-[#E8DDC9] text-[#5B5140]'
      } ${className}`}
    >
      <div className={`pointer-events-none absolute inset-2 rounded-[inherit] border border-dashed ${dark ? 'border-cream/25' : 'border-[#B9A684]'}`} />
      <Camera className={`mb-1 h-6 w-6 ${dark ? 'text-cream/60' : 'text-[#8B7B5E]'}`} strokeWidth={1.4} aria-hidden />
      <span className={`text-[11px] font-semibold tracking-[0.2em] ${dark ? 'text-[#F2A26B]' : 'text-orange-deep'}`}>FOTO {photo.no}</span>
      <span className={`font-serif italic ${compact ? 'text-base' : 'text-lg'} ${dark ? 'text-cream' : 'text-charcoal'}`}>{photo.label}</span>
      {DRAFT_MODE && (
        <>
          <code className={`rounded px-2 py-0.5 text-[11.5px] ${dark ? 'bg-black/30 text-cream' : 'bg-white/70'}`}>{photo.file}</code>
          {photo.hint && !compact && <span className="text-[11px] opacity-75">{photo.hint}</span>}
        </>
      )}
    </div>
  );
}

/** Marker for content that must be confirmed before going live. Hidden once DRAFT_MODE is false. */
export function Draft({ children = 'Bitte vor Veröffentlichung bestätigen', light = false }: { children?: React.ReactNode; light?: boolean }) {
  if (!DRAFT_MODE) return null;
  return (
    <span className={light ? 'draft bg-white/15 text-white ring-white/30' : 'draft'}>
      <Info className="h-3 w-3" aria-hidden />
      {children}
    </span>
  );
}

export function Eyebrow({ children, light = false, center = false }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  return <span className={`eyebrow ${light ? '!text-[#F2A26B]' : ''} ${center ? 'justify-center' : ''}`}>{children}</span>;
}
