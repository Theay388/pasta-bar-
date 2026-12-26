import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ['', '/speisekarte', '/impressum', '/datenschutz'].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: p === '' || p === '/speisekarte' ? 'weekly' : 'yearly', priority: p === '' ? 1 : 0.6 }));
}
