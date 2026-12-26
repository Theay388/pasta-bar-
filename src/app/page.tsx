import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureStrip from '@/components/FeatureStrip';
import MenuSection from '@/components/MenuSection';
import OffersSection from '@/components/OffersSection';
import StorySection from '@/components/StorySection';
import FeinkostSection from '@/components/FeinkostSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import ReservationForm from '@/components/ReservationForm';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import { Marquee } from '@/components/motion';
import { GALLERY, PHOTOS } from '@/content/site';
import { resolveAll, resolvePhoto } from '@/lib/photos';
import { getGoogleData } from '@/lib/google';

export const revalidate = 86400;

export default async function Home() {
  const google = await getGoogleData();
  const p = resolveAll(PHOTOS);
  const gallery = GALLERY.map((g) => ({ ...resolvePhoto(g), h: g.h }));
  return (
    <>
      <Navbar />
      <main id="inhalt">
        <Hero photo={p.hero} />
        <Marquee items={['Pasta alla Carbonara', 'Gnocchi mit Zitrone & Rucola', 'Taglierini mit Trüffel', 'Ravioli mit Butter und Salbei', 'Lasagna Bolognese', 'Ciabatta ab 4,90 €', 'Tiramisu', 'Mittagsangebot 12–17 Uhr · 12,50 €']} />
        <FeatureStrip />
        <MenuSection photos={p} />
        <OffersSection weekly={p.weekly} catering={p.catering} />
        <FeinkostSection photos={p} />
        <StorySection gianni={p.gianni} regal={p.regal} />
        <Gallery items={gallery} />
        <Reviews data={google} />
        <ReservationForm photo={p.table} />
        <Location />
      </main>
      <Footer />
    </>
  );
}
