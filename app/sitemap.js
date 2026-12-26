import { SITE, SERVICES, PRODUCTS, POSTS } from '@/data/site';
import { ENERGY_BRANDS } from '@/data/energy';

export default function sitemap() {
  const pages = ['', '/about-us', '/services', '/products', '/gallery', '/blogs', '/contact-us'];
  return [
    ...pages.map((p) => ({ url: SITE.url + p, changeFrequency: 'monthly', priority: p ? 0.8 : 1 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, priority: 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, priority: 0.7 })),
    ...ENERGY_BRANDS.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blogs/${p.slug}`, priority: 0.5 })),
  ];
}
