'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Phone } from 'lucide-react';
import { NAV, CONTACT } from '@/content/site';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/#start" className="group flex flex-col leading-none" aria-label="Gianni's Pasta-Bar – zur Startseite">
      <span className={`font-serif text-[28px] font-medium italic ${light ? 'text-cream' : 'text-forest'}`}>
        Gianni<span className="text-orange">’</span>s
      </span>
      <span className={`mt-1 pl-[2px] text-[10.5px] font-semibold uppercase tracking-[0.42em] ${light ? 'text-cream/70' : 'text-forest/70'}`}>Pasta-Bar</span>
    </a>
  );
}

export default function Navbar({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#start');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const ids = NAV.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const s = solid || scrolled;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${s ? 'bg-cream/90 shadow-[0_8px_30px_-12px_rgba(37,37,31,.25)] backdrop-blur-md' : 'bg-transparent'}`}>
      <div className={`container-x flex items-center gap-6 transition-all duration-500 ${s ? 'h-[72px]' : 'h-[92px]'}`}>
        <Logo light={!s && !open} />
        <nav aria-label="Hauptnavigation" className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={`/${n.href}`}
              className={`relative py-2 text-[14.5px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-orange after:transition-transform after:duration-300 hover:after:scale-x-100 ${active === n.href ? 'after:scale-x-100' : ''} ${s ? 'text-charcoal' : 'text-cream/90 hover:text-cream'}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="/#reservierung" className="btn btn-orange ml-auto hidden py-3 sm:inline-flex lg:ml-0">
          <CalendarDays className="h-4 w-4" aria-hidden /> Tisch reservieren
        </a>
        <button
          className="relative ml-auto h-11 w-11 rounded-full sm:ml-0 lg:hidden"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {[0, 1, 2].map((i) => (
            <motion.span key={i}
              className={`absolute left-1/2 top-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full ${s || open ? 'bg-forest' : 'bg-cream'}`}
              animate={open ? { y: i === 1 ? 0 : 0, rotate: i === 0 ? 45 : i === 2 ? -45 : 0, opacity: i === 1 ? 0 : 1 } : { y: (i - 1) * 7, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }} />
          ))}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 -z-10 flex flex-col bg-cream px-6 pb-10 pt-28 lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.a key={n.href} href={`/${n.href}`} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}
                  className="border-b border-forest/10 py-4 font-serif text-3xl text-forest">
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <a href="/#reservierung" onClick={() => setOpen(false)} className="btn btn-orange"><CalendarDays className="h-4 w-4" aria-hidden />Tisch reservieren</a>
              <a href={`tel:${CONTACT.phoneHref}`} className="btn btn-outline"><Phone className="h-4 w-4" aria-hidden />{CONTACT.phoneDisplay}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
