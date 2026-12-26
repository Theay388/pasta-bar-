'use client';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, HOURS, LINKS } from '@/content/site';
import { useConsent } from './consent';
import { Draft, Eyebrow, Reveal } from './ui';

export default function Location() {
  const [consent, setConsent] = useConsent();
  const rows = [
    { icon: MapPin, title: "Gianni's Pasta-Bar", text: `${CONTACT.street} · ${CONTACT.zip} ${CONTACT.city}` },
    { icon: Clock, title: 'Öffnungszeiten', text: HOURS.lines.map((l) => `${l.label}: ${l.value}`).join('\n') },
  ];
  return (
    <section id="kontakt" className="pb-24 md:pb-32">
      <div className="container-x">
        <Reveal className="grid overflow-hidden rounded-[28px] shadow-lift lg:grid-cols-[.85fr_1.15fr]">
          <div className="bg-forest p-8 text-cream sm:p-12">
            <Eyebrow light>Kontakt &amp; Anfahrt</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05]">Besuch uns an der<br />Schönhauser Allee</h2>
            <div className="mt-8 space-y-6">
              {rows.map(({ icon: I, title, text }) => (
                <div key={title} className="flex gap-4">
                  <I className="mt-0.5 h-5 w-5 flex-none text-[#F2A26B]" aria-hidden />
                  <div><p className="font-medium">{title}</p><p className="whitespace-pre-line text-[14.5px] text-cream/75">{text}</p></div>
                </div>
              ))}
              <a href={`tel:${CONTACT.phoneHref}`} className="flex gap-4 hover:text-[#F2A26B]">
                <Phone className="mt-0.5 h-5 w-5 flex-none text-[#F2A26B]" aria-hidden />
                <div><p className="font-medium">{CONTACT.phoneDisplay}</p><p className="text-[14.5px] text-cream/75">Zum Anrufen antippen</p></div>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex gap-4 hover:text-[#F2A26B]">
                <Mail className="mt-0.5 h-5 w-5 flex-none text-[#F2A26B]" aria-hidden />
                <p className="font-medium">{CONTACT.email}</p>
              </a>
            </div>
            <a href={LINKS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-orange group mt-9">Route planen <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
            {!HOURS.confirmed && <div className="mt-4"><Draft light>Öffnungszeiten bitte bestätigen</Draft></div>}
          </div>
          <div className="relative min-h-[360px] bg-[#E3E0D2]">
            {consent.maps ? (
              <iframe title="Karte: Gianni's Pasta-Bar" src={LINKS.mapEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                <MapPin className="h-9 w-9 text-orange" strokeWidth={1.5} aria-hidden />
                <p className="max-w-sm font-serif text-2xl text-forest">Karte anzeigen</p>
                <p className="max-w-sm text-[14px] text-charcoal/65">Beim Laden der Karte werden Daten an Google übertragen. Mehr dazu in der <a href="/datenschutz" className="underline">Datenschutzerklärung</a>.</p>
                <button onClick={() => setConsent({ ...consent, maps: true })} className="btn btn-forest">Google Maps laden</button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
