import { ArrowRight, Quote, Star } from 'lucide-react';
import { LINKS, DRAFT_MODE } from '@/content/site';
import type { GoogleData } from '@/lib/google';
import { Eyebrow, Reveal } from './ui';
import { SplitTitle } from './motion';

/**
 * Bewertungen: nur echte Google-Bewertungen (automatisch per API oder von Hand in content/site.ts → GOOGLE.reviews).
 * Keine erfundenen Namen, Zitate oder Sterne.
 */
function Stars({ value, className = 'h-4 w-4' }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= Math.round(value) ? 'fill-orange text-orange' : 'text-charcoal/20'}`} aria-hidden />
      ))}
    </span>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  );
}

export default function Reviews({ data }: { data: GoogleData }) {
  const list = data.reviews.slice(0, 6);
  const slots = list.length ? list : DRAFT_MODE ? [null, null, null] : [];
  return (
    <section id="bewertungen" className="border-y border-charcoal/[0.06] bg-cream-card py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>Bewertungen</Eyebrow>
            <SplitTitle className="h-section mt-3" text="Das sagen unsere Gäste" />
            {data.rating != null && (
              <p className="mt-4 flex items-center gap-3 text-charcoal/75">
                <span className="font-serif text-3xl text-forest">{data.rating.toFixed(1).replace('.', ',')}</span>
                <Stars value={data.rating} className="h-5 w-5" />
                <span className="flex items-center gap-1.5 text-sm"><GoogleG /> {data.count} Bewertungen auf Google</span>
              </p>
            )}
          </Reveal>
          <div className="flex flex-wrap gap-3 self-start md:self-auto">
            <a href={LINKS.writeReview} target="_blank" rel="noopener noreferrer" className="btn btn-orange group">
              <Star className="h-4 w-4" aria-hidden /> Bewertung schreiben
            </a>
            <a href={LINKS.reviews} target="_blank" rel="noopener noreferrer" className="btn btn-outline group">
              Alle auf Google <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </div>
        {slots.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {slots.map((r, i) => (
              <Reveal key={i} delay={(i % 3) * 0.1}>
                {r ? (
                  <figure className="card flex h-full flex-col p-8">
                    <div className="flex items-center justify-between">{r.rating != null ? <Stars value={r.rating} /> : <span />}<Quote className="h-7 w-7 text-orange/70" aria-hidden /></div>
                    <blockquote className="mt-4 line-clamp-[8] font-serif text-lg italic leading-relaxed">{r.text}</blockquote>
                    <figcaption className="mt-auto flex items-center gap-2 pt-5 text-sm text-charcoal/60">
                      <GoogleG />
                      {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{r.author}</a> : r.author}
                      {r.date && <span>· {r.date}</span>}
                    </figcaption>
                  </figure>
                ) : (
                  <div className="h-full rounded-[20px] border-[1.5px] border-dashed border-[#CDBB9A] bg-cream p-8">
                    <Quote className="h-8 w-8 text-orange/60" aria-hidden />
                    <p className="mt-4 font-serif text-lg italic text-charcoal/50">Hier erscheint eine echte Google-Bewertung.</p>
                    <p className="mt-5 text-[13px] text-charcoal/55">Platzhalter · keine erfundenen Namen oder Sterne</p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-8 max-w-xl text-charcoal/70">Lesen Sie, was unsere Gäste über uns schreiben – direkt bei Google.</p>
        )}
        <p className="mt-10 text-center text-[15px] text-charcoal/70">
          Waren Sie bei uns? Wir freuen uns über Ihre Bewertung auf Google –{' '}
          <a href={LINKS.writeReview} target="_blank" rel="noopener noreferrer" className="font-medium text-orange-deep underline underline-offset-4">jetzt bewerten</a>.
        </p>
      </div>
    </section>
  );
}
