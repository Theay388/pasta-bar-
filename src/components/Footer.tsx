'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT, HOURS, NAV, SITE } from '@/content/site';
import { Logo } from './Navbar';
import { openCookieSettings, useConsent } from './consent';

function CookieSettings() {
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useConsent();
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener('gpb-open-cookie-settings', on);
    return () => window.removeEventListener('gpb-open-cookie-settings', on);
  }, []);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/40 p-4 sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="cs-title" initial={{ y: 30 }} animate={{ y: 0 }} exit={{ y: 30 }}
            className="w-full max-w-md rounded-2xl bg-cream p-7 text-charcoal shadow-lift" onClick={(e) => e.stopPropagation()}>
            <h2 id="cs-title" className="font-serif text-2xl text-forest">Cookie-Einstellungen</h2>
            <p className="mt-2 text-[14px] text-charcoal/70">Wir verwenden keine Tracking-Cookies. Externe Inhalte laden wir nur mit Ihrer Zustimmung.</p>
            <label className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-cream-card p-4 ring-1 ring-charcoal/10">
              <span><span className="block font-medium">Google Maps</span><span className="text-[13px] text-charcoal/60">Karte im Bereich „Kontakt“</span></span>
              <input type="checkbox" className="h-5 w-5 accent-[#173D2C]" checked={consent.maps} onChange={(e) => setConsent({ ...consent, maps: e.target.checked })} />
            </label>
            <button onClick={() => setOpen(false)} className="btn btn-forest mt-6 w-full">Speichern</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/80">
      <div className="container-x grid gap-10 pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-[14.5px]">Frische Pasta, italienische Klassiker und echte Gastfreundschaft – seit {SITE.since} in Berlin-Mitte.</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-4 font-serif text-xl text-cream">Entdecken</p>
          <ul className="space-y-2 text-[14.5px]">{NAV.slice(1).map((n) => <li key={n.href}><a href={`/${n.href}`} className="hover:text-[#F2A26B]">{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <p className="mb-4 font-serif text-xl text-cream">Kontakt</p>
          <ul className="space-y-2 text-[14.5px]">
            <li>{CONTACT.street}</li><li>{CONTACT.zip} {CONTACT.city}</li>
            <li><a href={`tel:${CONTACT.phoneHref}`} className="hover:text-[#F2A26B]">{CONTACT.phoneDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-[#F2A26B]">{CONTACT.email}</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-serif text-xl text-cream">Öffnungszeiten</p>
          <ul className="space-y-2 text-[14.5px]">{HOURS.lines.map((l) => <li key={l.label}>{l.label}: {l.value}</li>)}</ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-4 border-t border-cream/10 py-7 text-[13.5px] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <div className="flex flex-wrap gap-6">
          <a href="/impressum" className="hover:text-[#F2A26B]">Impressum</a>
          <a href="/datenschutz" className="hover:text-[#F2A26B]">Datenschutz</a>
          <button onClick={openCookieSettings} className="hover:text-[#F2A26B]">Cookie-Einstellungen</button>
        </div>
      </div>
      <CookieSettings />
    </footer>
  );
}
