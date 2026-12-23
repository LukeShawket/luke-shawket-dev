import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/app/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // Everything is open. Google also needs the scripts and styles to see the pages as visitors do.
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
