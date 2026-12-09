import { DEFAULT_LANG, href, LANGS } from '#lib/i18n.ts';
import { PATH, SERVICES, SITE, WORK } from '#lib/content.ts';

/** Toutes les pages, chacune avec ses versions linguistiques (xhtml:link), comme Google le recommande. */
export const GET = (): Response => {
  const paths = [
    ...Object.values(PATH),
    ...SERVICES.map((s) => `${PATH.services}/${s.id}`),
    ...WORK.map((w) => `${PATH.work}/${w.id}`),
  ];
  const alt = (p: string): string =>
    [...LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE.url}${href(l, p)}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}${href(DEFAULT_LANG, p)}"/>`].join('');
  const urls = paths.flatMap((p) => LANGS.map((l) => `<url><loc>${SITE.url}${href(l, p)}</loc>${alt(p)}</url>`));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
