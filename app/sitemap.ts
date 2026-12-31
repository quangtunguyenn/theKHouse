import type { MetadataRoute } from 'next';
import { cakes } from '@/lib/cakes';
import { posts } from '@/lib/journal';
import { nav, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...nav.map((n) => n.href), '/dat-banh', '/chinh-sach', ...posts.map((p) => `/cam-nang/${p.slug}`), ...cakes.map((c) => `/mau-banh/${c.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
