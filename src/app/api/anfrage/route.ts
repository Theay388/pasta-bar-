/**
 * POST /api/anfrage – booking / catering enquiry.
 *
 * Storage (first one configured wins):
 *   1. Supabase  – SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY  (table "anfragen", see supabase/schema.sql)
 *   2. Local file – data/anfragen.jsonl (for local development only; serverless hosts have no lasting disk)
 * Email (optional): RESEND_API_KEY + MAIL_FROM + MAIL_TO → notification to the restaurant + receipt to the guest.
 * Spam: honeypot field, per-IP rate limit, optional Cloudflare Turnstile (TURNSTILE_SECRET_KEY).
 *
 * The guest is always told this is an ENQUIRY. Nothing here confirms a booking.
 */
import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { validate, type Enquiry } from '@/lib/validation';
import { CONTACT, SITE } from '@/content/site';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 6;
}

const clean = (s: unknown, max = 200) => (typeof s === 'string' ? s.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function store(row: Record<string, unknown>) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    const r = await fetch(`${url}/rest/v1/anfragen`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
    return 'supabase';
  }
  const dir = path.join(process.cwd(), 'data');
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(path.join(dir, 'anfragen.jsonl'), JSON.stringify({ ...row, created_at: new Date().toISOString() }) + '\n');
  return 'file';
}

async function mail(to: string, subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.MAIL_FROM;
  if (!key || !from) return false;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) console.error('Resend error', r.status, await r.text());
  return r.ok;
}

async function turnstileOk(token: unknown, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== 'string' || !token) return false;
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  return ((await r.json()) as { success?: boolean }).success === true;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) return NextResponse.json({ message: 'Zu viele Anfragen. Bitte versuche es in einigen Minuten erneut.' }, { status: 429 });

  let body: Partial<Enquiry> & { turnstileToken?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ message: 'Ungültige Anfrage.' }, { status: 400 }); }

  if (body.website) return NextResponse.json({ ok: true }); // honeypot: pretend success for bots
  if (!(await turnstileOk(body.turnstileToken, ip))) return NextResponse.json({ message: 'Sicherheitsprüfung fehlgeschlagen.' }, { status: 400 });

  const e: Enquiry = {
    type: body.type === 'catering' ? 'catering' : 'reservierung',
    name: clean(body.name, 80), email: clean(body.email, 120), phone: clean(body.phone, 40),
    date: clean(body.date, 10), time: clean(body.time, 5), guests: Number(body.guests),
    message: clean(body.message, 1500), consent: body.consent === true,
  };
  const fields = validate(e);
  if (Object.keys(fields).length) return NextResponse.json({ message: 'Bitte prüfe die markierten Felder.', fields }, { status: 400 });

  const row = { typ: e.type, name: e.name, email: e.email, telefon: e.phone, datum: e.date, uhrzeit: e.type === 'reservierung' ? e.time : null, personen: e.guests, nachricht: e.message || null, status: 'neu' };
  try {
    await store(row);
  } catch (err) {
    console.error('store failed', err);
    return NextResponse.json({ message: 'Deine Anfrage konnte gerade nicht gespeichert werden. Bitte ruf uns an: 030 44 32 38 30.' }, { status: 500 });
  }

  const label = e.type === 'catering' ? 'Catering-Anfrage' : 'Reservierungsanfrage';
  const when = new Date(e.date + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }) + (e.type === 'reservierung' ? ` um ${e.time} Uhr` : '');
  const to = process.env.MAIL_TO;
  if (to) {
    await mail(to, `Neue ${label}: ${e.name}, ${when}, ${e.guests} Pers.`,
      `<h2>Neue ${label}</h2><p><b>${esc(e.name)}</b><br>${esc(when)} · ${e.guests} Personen<br>Tel: ${esc(e.phone)}<br>E-Mail: ${esc(e.email)}</p>${e.message ? `<p>${esc(e.message)}</p>` : ''}<p>Bitte dem Gast bestätigen oder absagen.</p>`, e.email);
  }
  await mail(e.email, `Deine ${label} bei ${SITE.name}`,
    `<p>Hallo ${esc(e.name.split(' ')[0])},</p><p>vielen Dank! Deine ${label} für <b>${esc(when)}</b> (${e.guests} Personen) ist bei uns eingegangen.</p><p><b>Bitte beachte: Die Anfrage ist noch nicht bestätigt.</b> Wir melden uns so schnell wie möglich per Telefon oder E-Mail.</p><p>Grazie e a presto!<br>${SITE.name}<br>${CONTACT.street}, ${CONTACT.zip} ${CONTACT.city} · ${CONTACT.phoneDisplay}</p>`);

  return NextResponse.json({ ok: true }, { status: 201 });
}
