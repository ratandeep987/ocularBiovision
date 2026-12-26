import { SITE, PRODUCTS } from '../lib/site';
export const dynamic = 'force-static';
export default function sitemap() {
  return ['', '/about', '/products', '/contact'].map((p) => ({ url: `${SITE.url}${p}/` })).concat(PRODUCTS.map((p) => ({ url: `${SITE.url}/products/${p.slug}/` })));
}
