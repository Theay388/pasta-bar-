import 'server-only';
import { GOOGLE } from '@/content/site';

export type GoogleReview = { author: string; rating: number | null; text: string; date?: string; photo?: string; url?: string };
export type GoogleData = { rating: number | null; count: number | null; reviews: GoogleReview[]; live: boolean };

/**
 * Lädt Bewertungen automatisch über die Google Places API (New), wenn
 * GOOGLE_PLACES_API_KEY und eine Place ID gesetzt sind. Ergebnis wird 24 h zwischengespeichert.
 * Ohne Schlüssel: die von Hand eingetragenen Bewertungen aus content/site.ts.
 */
export async function getGoogleData(): Promise<GoogleData> {
  const manual: GoogleData = { rating: null, count: null, reviews: GOOGLE.reviews, live: false };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || GOOGLE.placeId;
  if (!key || !placeId) return manual;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=de`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const d = await res.json();
    const reviews: GoogleReview[] = (d.reviews ?? [])
      .filter((r: any) => r?.text?.text || r?.originalText?.text)
      .map((r: any) => ({
        author: r.authorAttribution?.displayName ?? 'Google-Nutzer',
        photo: r.authorAttribution?.photoUri,
        url: r.authorAttribution?.uri,
        rating: r.rating ?? 0,
        text: r.text?.text ?? r.originalText?.text,
        date: r.relativePublishTimeDescription,
      }));
    return { rating: d.rating ?? null, count: d.userRatingCount ?? null, reviews: reviews.length ? reviews : GOOGLE.reviews, live: true };
  } catch (e) {
    console.error('Google-Bewertungen konnten nicht geladen werden:', e);
    return manual;
  }
}
