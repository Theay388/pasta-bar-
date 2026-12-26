import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { CONTACT } from '@/content/site';

export const metadata: Metadata = { title: 'Datenschutz', alternates: { canonical: '/datenschutz' } };

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>Gianni&apos;s Pasta-Bar, <mark>Inhaber: Vor- und Nachname</mark>, {CONTACT.street}, {CONTACT.zip} {CONTACT.city}, Telefon {CONTACT.phoneDisplay}, E-Mail {CONTACT.email}</p>
      <h2>2. Hosting</h2>
      <p>Diese Website wird bei <mark>Hosting-Anbieter eintragen (z. B. Vercel Inc., Region Frankfurt)</mark> gehostet. Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser) in Server-Logfiles verarbeitet, um die Website sicher und stabil bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung.</p>
      <h2>3. Reservierungs- und Catering-Anfragen</h2>
      <p>Wenn Sie uns über das Formular eine Anfrage senden, verarbeiten wir Name, E-Mail-Adresse, Telefonnummer, Datum, Uhrzeit, Personenzahl und Ihre Nachricht, um die Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden bei <mark>Datenbank-Anbieter eintragen (z. B. Supabase, Region EU)</mark> gespeichert; Benachrichtigungs-E-Mails versenden wir über <mark>E-Mail-Dienst eintragen (z. B. Resend)</mark>. Wir löschen die Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind, spätestens nach <mark>Frist eintragen, z. B. 6 Monaten</mark>, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
      <h2>4. Google Maps</h2>
      <p>Die Karte im Bereich „Kontakt“ wird erst geladen, wenn Sie dem ausdrücklich zustimmen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Dabei werden Daten, u. a. Ihre IP-Adresse, an Google Ireland Limited übertragen und ggf. in den USA verarbeitet. Ihre Zustimmung können Sie jederzeit über „Cookie-Einstellungen“ im Fußbereich widerrufen.</p>
      <h2>5. Schriftarten</h2>
      <p>Die verwendeten Schriftarten werden lokal von unserem Server geladen. Es findet keine Verbindung zu Servern von Google Fonts statt.</p>
      <h2>6. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine erteilte Einwilligung zu widerrufen. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit.</p>
    </LegalPage>
  );
}
