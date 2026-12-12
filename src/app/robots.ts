import type { MetadataRoute } from 'next';

// PREVIEW POSTURE: the whole site is closed to crawlers. When PDFA authorises a public
// launch, change this to allow '/' (and remove the robots block in src/app/layout.tsx).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', disallow: '/' }],
  };
}
