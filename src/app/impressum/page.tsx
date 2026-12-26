import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { CONTACT } from '@/content/site';

export const metadata: Metadata = { title: 'Impressum', robots: { index: true, follow: true }, alternates: { canonical: '/impressum' } };

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>Gianni&apos;s Pasta-Bar<br /><mark>Inhaber: Vor- und Nachname</mark><br />{CONTACT.street}<br />{CONTACT.zip} {CONTACT.city}</p>
      <h2>Kontakt</h2>
      <p>Telefon: {CONTACT.phoneDisplay}<br />E-Mail: {CONTACT.email}</p>
      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: <mark>DE … (falls vorhanden)</mark></p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    </LegalPage>
  );
}
