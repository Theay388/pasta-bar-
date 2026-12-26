import type { Metadata, Viewport } from 'next';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './globals.css';
import { SITE, CONTACT, HOURS } from '@/content/site';
import { IntroCurtain, ScrollProgress, SmoothScroll } from '@/components/motion';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Gianni's Pasta-Bar – Hausgemachte Pasta in Berlin-Mitte", template: "%s | Gianni's Pasta-Bar" },
  description: SITE.description,
  keywords: ['Pasta Berlin', 'Pasta Restaurant Berlin Mitte', 'Italienisches Restaurant Schönhauser Allee', 'Mittagstisch Berlin', 'Hausgemachte Pasta Berlin', 'Italienisches Essen Berlin'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'de_DE', url: SITE.url, siteName: SITE.name,
    title: "Gianni's Pasta-Bar – Ein Stück Italien. Mitten in Berlin.",
    description: SITE.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: "Gianni's Pasta-Bar" }],
  },
  // Testphase: nicht bei Google listen, bis NEXT_PUBLIC_ALLOW_INDEXING=true gesetzt ist (nach Domain-Umzug).
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true' ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#173D2C', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: SITE.name,
  url: SITE.url,
  telephone: CONTACT.phoneHref,
  email: CONTACT.email,
  servesCuisine: ['Italienisch', 'Pasta'],
  priceRange: '€',
  foundingDate: String(SITE.since),
  address: { '@type': 'PostalAddress', streetAddress: CONTACT.street, postalCode: CONTACT.zip, addressLocality: CONTACT.city, addressCountry: 'DE' },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: HOURS.open, closes: HOURS.close,
  }],
  acceptsReservations: true,
  hasMenu: `${SITE.url}/#speisekarte`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className="bg-cream font-sans text-charcoal antialiased">
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">Zum Inhalt springen</a>
        <IntroCurtain />
        <SmoothScroll />
        <ScrollProgress />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
