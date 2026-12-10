/** Les données structurées schema.org du site, construites depuis le contenu déclaré. */
import { href, type Lang } from './i18n.ts';
import { PATH, type Offer, type Service, SERVICES, SITE, type Work } from './content.ts';

const url = (lang: Lang, path: string): string => `${SITE.url}${href(lang, path)}`;

const person = {
  '@type': 'Person',
  '@id': `${SITE.url}/#olivier`,
  name: SITE.owner,
  url: SITE.url,
  sameAs: [SITE.github],
} as const;

export const organization = (lang: Lang): object => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#studio`,
  name: SITE.name,
  url: url(lang, PATH.home),
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/og.png`,
  description: SITE.description[lang],
  email: SITE.email,
  founder: person,
  areaServed: [{ '@type': 'Country', name: 'France' }, { '@type': 'Place', name: 'Europe' }],
  address: { '@type': 'PostalAddress', addressRegion: 'Île-de-France', addressCountry: 'FR' },
  knowsAbout: ['Web development', 'SEO', 'Electronics design', 'KiCad', 'ESP32', 'Sub-GHz radio', 'Firmware', 'Home Assistant', 'MQTT'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title[lang], url: url(lang, `${PATH.services}/${s.id}`) } })),
  },
  sameAs: [SITE.github],
});

export const breadcrumbs = (lang: Lang, trail: readonly { name: string; path: string }[]): object => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: url(lang, t.path) })),
});

export const serviceLd = (lang: Lang, s: Service): object => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.title[lang],
  serviceType: s.seoTitle[lang],
  description: s.intro[lang],
  url: url(lang, `${PATH.services}/${s.id}`),
  provider: { '@id': `${SITE.url}/#studio` },
  areaServed: 'Europe',
});

/** Un forfait au prix affiché, pour les moteurs de recherche. */
export const offerLd = (lang: Lang, o: Offer): object => ({
  '@context': 'https://schema.org',
  '@type': 'Offer',
  name: o.title[lang],
  description: o.lead[lang],
  price: o.price,
  priceCurrency: 'EUR',
  url: url(lang, PATH.pricing),
  seller: { '@id': `${SITE.url}/#studio` },
  itemOffered: { '@type': 'Service', name: o.title[lang], provider: { '@id': `${SITE.url}/#studio` } },
});

export const workLd = (lang: Lang, w: Work): object => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: w.title,
  description: w.summary[lang],
  url: url(lang, `${PATH.work}/${w.id}`),
  image: `${SITE.url}${w.image.src}`,
  creator: person,
  keywords: w.stack.join(', '),
  sameAs: w.links.map((l) => l.href),
});
