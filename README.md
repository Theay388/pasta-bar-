# Gianni's Pasta-Bar – Website

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lenis (smooth scrolling) · Lucide icons. All customer-facing text is German.

**Status: base version.** All sections, animations, booking and catering enquiries, legal pages and SEO are working.
Photos are placeholders (named slots). Next step: the admin panel for Gianni.

---

## 1. Run it on your computer

1. Install **Node.js 20 LTS** (https://nodejs.org) and **VS Code**.
2. Open a terminal in this folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open https://giannis-pasta-bar.vercel.app/

Test the production build: `npm run build && npm start`

## Animations

Intro curtain with logo, smooth scrolling, orange scroll-progress bar, dish ticker, headings rising word by word,
cards tilting towards the mouse (menu + offers), parallax photos, "2004" counting up, magnetic hero buttons,
gallery wipe-in, menu tab transitions, lightbox zoom. All in `src/components/motion.tsx`.

If the device has **"reduce motion"** switched on (Windows: Settings → Accessibility → Visual effects → *Animation effects* off),
visitors get soft fades only. Switch *Animation effects* on to see everything.

**Windows/PowerShell:** if `npm` is blocked, use `npm.cmd install` / `npm.cmd run dev`.

## 2. Where to change things

| What | File |
|---|---|
| Menu, prices, offers, opening hours, contact, photo slots | `src/content/site.ts` |
| Draft notes ("bitte bestätigen") on/off | `DRAFT_MODE` in `src/content/site.ts` → `false` before going live |
| Real reviews (only verified ones!) | `REVIEWS` in `src/components/Reviews.tsx` |
| Impressum / Datenschutz | `src/app/impressum/page.tsx`, `src/app/datenschutz/page.tsx` – fill in the orange-marked parts |
| Colours, fonts | `tailwind.config.ts` |

## 3. Adding photos

Put a photo with **exactly this name** into `public/images/`, then rebuild (`npm run build`, or push to GitHub → Vercel rebuilds).
The placeholder is replaced automatically.

| No. | File name | Content |
|---|---|---|
| 01 | `01-hero-pasta.jpg` | Hero: pasta close-up (landscape, ≥ 2400 × 1400 px) |
| 02 | `02-gericht-carbonara.jpg` | Pasta alla Carbonara (4:3, ≥ 1200 px) |
| 03 | `03-gericht-pesto.jpg` | Pasta mit Basilikumpesto |
| 04 | `04-gericht-wildschwein.jpg` | Pasta mit Wildschweinragout |
| 05 | `05-angebot-woche.jpg` | Dish of the week |
| 06 | `06-angebot-catering.jpg` | Set table / catering |
| 07 | `07-gianni-theke.jpg` | Gianni at the counter (portrait) |
| 08 | `08-feinkost-regal.jpg` | Deli shelf |
| 09–16 | `09-galerie-pasta.jpg`, `10-galerie-zutaten.jpg`, `11-galerie-innenraum.jpg`, `12-galerie-gaeste.jpg`, `13-galerie-spezialitaeten.jpg`, `14-galerie-zubereitung.jpg`, `15-galerie-dessert.jpg`, `16-galerie-wein.jpg` | Gallery |
| 17 | `17-reservierung-tisch.jpg` | Table / atmosphere |
| 18–22 | `18-feinkost-wein.jpg`, `19-feinkost-tortellini.jpg`, `20-feinkost-pesto.jpg`, `21-feinkost-pasta.jpg`, `22-feinkost-kekse.jpg` | Feinkost section |

Stock photos: set `stock: true` on that slot in `site.ts` – it is then labelled "Beispielbild".
Tip: compress photos (e.g. squoosh.app) to under ~500 KB each. Next.js also optimises them automatically.

## 4. Booking & catering enquiries

`POST /api/anfrage` validates the input (also in the browser), blocks spam (honeypot + rate limit, optional Turnstile), stores the enquiry and sends emails.
The guest is always told it is an **enquiry, not yet confirmed**.

* **Without settings:** saved to `data/anfragen.jsonl` (local testing only – Vercel has no permanent disk).
* **For the live site:**
  1. Create a free Supabase project (region **Frankfurt**), open *SQL Editor*, paste `supabase/schema.sql`, *Run*.
  2. Create a Resend account, verify the domain `giannis-pastabar.de` (adds DNS records – leave existing MX records alone).
  3. Fill in the values from `.env.example` in Vercel → Settings → Environment Variables.

## 5. Deploy (Vercel)

1. Create a GitHub repository and push this folder (`node_modules`, `.next`, `data` are ignored).
2. vercel.com → *Add New Project* → import the repository → Framework: Next.js → *Deploy*.
3. Settings → **Functions region: Frankfurt (fra1)**. Add the environment variables, redeploy.
4. You get a preview link for every change – let Gianni approve there.
5. Settings → **Domains** → add `giannis-pastabar.de` and `www.giannis-pastabar.de`.
   At the domain provider change **only** the A / CNAME records Vercel shows. **Do not touch MX records** (email).
6. Check: https works, a test booking arrives in Supabase and by email, email still works.

## 6. Before going live – checklist

- [ ] Prices, lunch offer, opening hours confirmed by Gianni → `DRAFT_MODE = false`
- [ ] Impressum and Datenschutz completed and checked
- [ ] Photos added (or slots clearly labelled as stock)
- [ ] AVV (data processing agreement) signed with Vercel, Supabase, Resend
- [ ] Test booking + catering enquiry on a phone
- [ ] Google Search Console + sitemap (`/sitemap.xml`), Google Business Profile updated

## Tested (base version)

Production build without errors. Browser tests (desktop + iPhone size), all passing:
menu tabs, drinks empty state, gallery lightbox (open, arrow keys, close), empty form shows errors,
reservation success ("noch nicht bestätigt"), catering button switches the form, Google Maps only after consent
and removed when consent is revoked, sticky header, no console errors, no sideways scrolling on phones, mobile menu.

## Google-Bewertungen

- **Button „Bewertung schreiben“:** in `src/content/site.ts` → `GOOGLE.placeId` die Place ID eintragen (beginnt mit `ChIJ…`, zu finden mit Googles „Place ID Finder“). Dann führt der Button direkt zum Bewertungsformular bei Google. Ohne Place ID öffnet er das Restaurant in Google Maps.
- **Bewertungen von Hand:** echte Google-Bewertungen in `GOOGLE.reviews` eintragen (`author`, `rating` 1–5, `text`, optional `date`). Keine erfundenen Bewertungen.
- **Automatisch:** in Google Cloud die „Places API (New)“ aktivieren, einen API-Schlüssel erstellen und als `GOOGLE_PLACES_API_KEY` (in Vercel) eintragen. Dann zeigt die Seite die Gesamtbewertung, die Anzahl und bis zu 5 aktuelle Bewertungen. Die Daten werden einmal pro Tag aktualisiert. Fällt die API aus, erscheinen die Bewertungen von Hand.
