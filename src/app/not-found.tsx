import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export default function NotFound() {
  return (
    <>
      <Navbar solid />
      <main id="inhalt" className="container-x flex min-h-[70vh] flex-col items-start justify-center pt-28">
        <span className="eyebrow">Fehler 404</span>
        <h1 className="h-section mt-3">Diese Seite gibt es leider nicht.</h1>
        <p className="mt-4 text-charcoal/70">Vielleicht hat jemand die letzte Portion Pasta gegessen. Zurück zur Startseite?</p>
        <a href="/" className="btn btn-forest mt-8">Zur Startseite</a>
      </main>
      <Footer />
    </>
  );
}
