/** Shared validation for the booking / catering enquiry (used in the browser and on the server). */
import { HOURS } from '@/content/site';

export type EnquiryType = 'reservierung' | 'catering';
export type Enquiry = {
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: number;
  message: string;
  consent: boolean;
  website?: string; // honeypot – must stay empty
};
export type Errors = Partial<Record<keyof Enquiry, string>>;

export const TIME_SLOTS = (() => {
  const out: string[] = [];
  const [kh, km] = HOURS.kitchenClose.split(':').map(Number);
  const last = kh * 60 + km - 30;
  for (let m = 11 * 60 + 30; m <= last; m += 30) out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  return out;
})();

export function todayBerlin(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date());
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+\d][\d\s/()-]{5,}$/;

export function validate(e: Partial<Enquiry>): Errors {
  const err: Errors = {};
  const type = e.type === 'catering' ? 'catering' : 'reservierung';
  if (!e.name || e.name.trim().length < 2) err.name = 'Bitte gib deinen Namen an.';
  if (!e.email || !emailRe.test(e.email.trim())) err.email = 'Bitte gib eine gültige E-Mail-Adresse an.';
  if (!e.phone || !phoneRe.test(e.phone.trim())) err.phone = 'Bitte gib eine gültige Telefonnummer an.';
  if (!e.date || !/^\d{4}-\d{2}-\d{2}$/.test(e.date)) err.date = 'Bitte wähle ein Datum.';
  else {
    if (e.date < todayBerlin()) err.date = 'Das Datum liegt in der Vergangenheit.';
    else if (type === 'reservierung') {
      const dow = new Date(e.date + 'T12:00:00').getDay();
      if (!HOURS.days.includes(dow)) err.date = 'An diesem Tag haben wir geschlossen (Sonntag).';
    }
  }
  if (type === 'reservierung') {
    if (!e.time || !TIME_SLOTS.includes(e.time)) err.time = 'Bitte wähle eine Uhrzeit.';
    const g = Number(e.guests);
    if (!Number.isInteger(g) || g < 1 || g > 12) err.guests = 'Online für 1–12 Personen. Größere Gruppen bitte telefonisch.';
  } else {
    const g = Number(e.guests);
    if (!Number.isInteger(g) || g < 1 || g > 500) err.guests = 'Bitte gib die ungefähre Anzahl der Gäste an.';
    if (!e.message || e.message.trim().length < 10) err.message = 'Bitte beschreibe kurz deinen Anlass.';
  }
  if (e.message && e.message.length > 1500) err.message = 'Bitte fasse dich etwas kürzer (max. 1500 Zeichen).';
  if (!e.consent) err.consent = 'Bitte stimme der Verarbeitung deiner Daten zu.';
  return err;
}
