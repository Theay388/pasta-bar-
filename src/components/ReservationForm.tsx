'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CalendarDays, CheckCircle2, Loader2, PartyPopper } from 'lucide-react';
import { CONTACT } from '@/content/site';
import { TIME_SLOTS, todayBerlin, validate, type Enquiry, type Errors } from '@/lib/validation';
import type { ResolvedPhoto } from '@/lib/photos';
import { Eyebrow, PhotoFrame, Reveal } from './ui';
import { SplitTitle } from './motion';

const empty: Enquiry = { type: 'reservierung', name: '', email: '', phone: '', date: '', time: '19:00', guests: 2, message: '', consent: false, website: '' };

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-charcoal">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#B42318]">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden />{error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ReservationForm({ photo }: { photo: ResolvedPhoto }) {
  const [f, setF] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const catering = f.type === 'catering';

  // "Jetzt anfragen" buttons elsewhere on the page switch this form to catering.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('[data-anfrage]') as HTMLElement | null;
      if (a) setF((s) => ({ ...s, type: a.dataset.anfrage === 'catering' ? 'catering' : 'reservierung' }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/anfrage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setState('sent'); return; }
      if (data.fields) setErrors(data.fields);
      setServerMsg(data.message || 'Etwas ist schiefgelaufen.');
      setState('error');
    } catch {
      setServerMsg('Keine Verbindung. Bitte versuche es erneut oder ruf uns an.');
      setState('error');
    }
  }

  const err = (k: keyof Enquiry) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-err` } : {});
  const ring = (k: keyof Enquiry) => (errors[k] ? 'field !border-[#B42318] focus:!ring-[#B42318]/10' : 'field');

  return (
    <section id="reservierung" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Reservierung</Eyebrow>
          <SplitTitle className="h-section mt-3" text={'Dein Tisch\nwartet auf dich.'} />
          <p className="mt-5 max-w-md text-charcoal/70">
            Schick uns deine Anfrage – Gianni bestätigt deine Reservierung persönlich per Telefon oder E-Mail. Für Gruppen ab 12 Personen ruf uns gern direkt an.
          </p>
          <a href={`tel:${CONTACT.phoneHref}`} className="mt-5 inline-block font-serif text-[28px] text-forest hover:text-orange-deep">{CONTACT.phoneDisplay}</a>
          <PhotoFrame photo={photo} sizes="(min-width:1024px) 40vw, 100vw" className="mt-8 hidden aspect-[16/10] rounded-[20px] lg:flex" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[24px] bg-cream-card p-6 shadow-lift ring-1 ring-charcoal/[0.06] sm:p-10">
            <AnimatePresence mode="wait">
              {state === 'sent' ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}>
                    {catering ? <PartyPopper className="h-14 w-14 text-orange" strokeWidth={1.4} /> : <CheckCircle2 className="h-14 w-14 text-forest" strokeWidth={1.4} />}
                  </motion.div>
                  <h3 className="mt-5 font-serif text-3xl text-forest">Grazie, {f.name.split(' ')[0]}!</h3>
                  <p className="mt-3 max-w-sm text-charcoal/70">
                    Deine {catering ? 'Catering-Anfrage' : 'Reservierungsanfrage'} ist bei uns eingegangen. <strong>Sie ist noch nicht bestätigt</strong> – wir melden uns so schnell wie möglich per Telefon oder E-Mail.
                  </p>
                  <button onClick={() => { setF(empty); setState('idle'); }} className="btn btn-outline mt-7">Neue Anfrage</button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <div role="radiogroup" aria-label="Art der Anfrage" className="mb-2 grid grid-cols-2 rounded-full bg-cream-deep p-1">
                    {(['reservierung', 'catering'] as const).map((t) => (
                      <button key={t} type="button" role="radio" aria-checked={f.type === t} onClick={() => set('type', t)}
                        className={`relative rounded-full py-2.5 text-[14px] font-medium transition-colors ${f.type === t ? 'text-cream' : 'text-charcoal/70'}`}>
                        {f.type === t && <motion.span layoutId="type-pill" className="absolute inset-0 rounded-full bg-forest" />}
                        <span className="relative">{t === 'reservierung' ? 'Tisch reservieren' : 'Catering & Feiern'}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name}><input id="name" className={ring('name')} autoComplete="name" placeholder="Vor- und Nachname" value={f.name} onChange={(e) => set('name', e.target.value)} {...err('name')} /></Field>
                    <Field id="email" label="E-Mail-Adresse" error={errors.email}><input id="email" type="email" className={ring('email')} autoComplete="email" placeholder="name@beispiel.de" value={f.email} onChange={(e) => set('email', e.target.value)} {...err('email')} /></Field>
                    <Field id="phone" label="Telefonnummer" error={errors.phone}><input id="phone" type="tel" className={ring('phone')} autoComplete="tel" placeholder="0176 1234567" value={f.phone} onChange={(e) => set('phone', e.target.value)} {...err('phone')} /></Field>
                    <Field id="guests" label={catering ? 'Ungefähre Gästezahl' : 'Anzahl der Personen'} error={errors.guests}>
                      {catering
                        ? <input id="guests" type="number" min={1} max={500} className={ring('guests')} value={f.guests} onChange={(e) => set('guests', Number(e.target.value))} {...err('guests')} />
                        : <select id="guests" className={ring('guests')} value={f.guests} onChange={(e) => set('guests', Number(e.target.value))} {...err('guests')}>
                            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'Personen'}</option>)}
                          </select>}
                    </Field>
                    <Field id="date" label={catering ? 'Wunschtermin' : 'Datum'} error={errors.date}><input id="date" type="date" min={todayBerlin()} className={ring('date')} value={f.date} onChange={(e) => set('date', e.target.value)} {...err('date')} /></Field>
                    {!catering && (
                      <Field id="time" label="Uhrzeit" error={errors.time}>
                        <select id="time" className={ring('time')} value={f.time} onChange={(e) => set('time', e.target.value)} {...err('time')}>
                          {TIME_SLOTS.map((t) => <option key={t} value={t}>{t} Uhr</option>)}
                        </select>
                      </Field>
                    )}
                  </div>
                  <Field id="message" label={catering ? 'Anlass & Wünsche' : 'Besondere Wünsche (optional)'} error={errors.message}>
                    <textarea id="message" rows={4} className={ring('message')} placeholder={catering ? 'z. B. Geburtstag, 30 Gäste, Pasta-Buffet …' : 'Allergien, Kinderstuhl, Anlass …'} value={f.message} onChange={(e) => set('message', e.target.value)} {...err('message')} />
                  </Field>
                  {/* Honeypot: hidden from people, bots fill it in */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" value={f.website} onChange={(e) => set('website', e.target.value)} aria-hidden />
                  <Field id="consent" label="" error={errors.consent}>
                    <label className="flex cursor-pointer items-start gap-3 text-[13.5px] text-charcoal/75">
                      <input id="consent" type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-4 w-4 flex-none accent-[#173D2C]" {...err('consent')} />
                      <span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden. Mehr in der <a href="/datenschutz" className="underline underline-offset-2">Datenschutzerklärung</a>.</span>
                    </label>
                  </Field>

                  {state === 'error' && <p role="alert" className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-[14px] text-[#B42318]">{serverMsg} Telefon: {CONTACT.phoneDisplay}</p>}

                  <button type="submit" disabled={state === 'sending'} className="btn btn-orange w-full !py-4 disabled:opacity-70">
                    {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <CalendarDays className="h-4 w-4" aria-hidden />}
                    {state === 'sending' ? 'Wird gesendet …' : catering ? 'Anfrage senden' : 'Tisch reservieren'}
                  </button>
                  <p className="text-center text-[12.5px] text-charcoal/55">Dies ist eine Anfrage. Die Reservierung gilt erst nach Bestätigung durch das Restaurant.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
