import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Draft } from '@/components/ui';
import { MENU, euro } from '@/content/site';

export const metadata: Metadata = {
  title: 'Speisekarte',
  description: 'Die komplette Speisekarte von Gianni’s Pasta-Bar: Vorspeisen, hausgemachte Pasta, Gnocchi, Ravioli, Tagesgerichte und Desserts.',
  alternates: { canonical: '/speisekarte' },
};

export default function Speisekarte() {
  return (
    <>
      <Navbar solid />
      <main id="inhalt" className="container-x pb-24 pt-36">
        <span className="eyebrow">Speisekarte</span>
        <h1 className="h-section mt-3">Unsere vollständige Speisekarte</h1>
        <div className="mt-4"><Draft>Preise von der Tafel (Dez. 2026) – vor Veröffentlichung kurz bestätigen</Draft></div>
        <nav aria-label="Kategorien" className="mt-8 flex flex-wrap gap-2.5">
          {MENU.map((c) => <a key={c.id} href={`#${c.id}`} className="rounded-full border border-charcoal/10 bg-cream-card px-4 py-2 text-sm hover:border-forest">{c.title}</a>)}
        </nav>
        <div className="mt-12 grid gap-14 lg:grid-cols-2">
          {MENU.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-28">
              <h2 className="font-serif text-3xl text-forest">{c.title}</h2>
              <p className="mt-1 font-serif italic text-charcoal/65">{c.intro}</p>
              {c.dishes.length ? (
                <ul className="mt-5">
                  {c.dishes.map((d) => (
                    <li key={d.name} className="flex items-baseline gap-3 border-b border-charcoal/10 py-3.5">
                      <div className="min-w-0"><p className="font-serif text-lg">{d.name}</p>{d.description && <p className="text-[13.5px] text-charcoal/60">{d.description}</p>}</div>
                      <span aria-hidden className="flex-1 translate-y-[-5px] border-b border-dotted border-[#CDBB9A]" />
                      {d.price != null && <span className="whitespace-nowrap font-medium tabular-nums text-orange-deep">{d.priceNote ? `${d.priceNote} ` : ''}{euro(d.price)}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 text-charcoal/70">Unsere Getränkekarte finden Sie vor Ort – Gianni berät Sie gern beim Wein. <Draft>Getränke ergänzen</Draft></p>
              )}
            </section>
          ))}
        </div>
        <p className="mt-16 border-t border-charcoal/10 pt-6 text-[13px] text-charcoal/55">Alle Preise in Euro inkl. gesetzlicher MwSt. Informationen zu Allergenen und Zusatzstoffen erhalten Sie gern bei unserem Personal.</p>
      </main>
      <Footer />
    </>
  );
}
