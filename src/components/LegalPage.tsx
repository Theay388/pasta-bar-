import Navbar from './Navbar';
import Footer from './Footer';
import { Draft } from './ui';

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar solid />
      <main id="inhalt" className="container-x max-w-3xl pb-24 pt-36">
        <h1 className="h-section">{title}</h1>
        <div className="mt-4"><Draft>Vorlage – vor Veröffentlichung vervollständigen und rechtlich prüfen lassen</Draft></div>
        <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-charcoal/85 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-forest [&_mark]:rounded [&_mark]:bg-orange-wash [&_mark]:px-1 [&_mark]:text-orange-deep">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
