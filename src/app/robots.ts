import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
export default function robots(): MetadataRoute.Robots {
  // Testphase (z. B. auf vercel.app): Suchmaschinen aussperren. Live schalten mit NEXT_PUBLIC_ALLOW_INDEXING=true.
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: `${SITE.url}/sitemap.xml` };
}
