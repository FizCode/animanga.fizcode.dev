import { site } from '@/data/site';

/** Structured data (schema.org) that search engines read next to the page's text. */
export type JsonLd = Record<string, unknown>;

export const appSchema = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: site.appName,
  description: site.description,
  url: site.url,
  operatingSystem: 'Android',
  applicationCategory: 'EntertainmentApplication',
  installUrl: site.playStoreUrl,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: site.developer.name, url: site.developer.url },
});
