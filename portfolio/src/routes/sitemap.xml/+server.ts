import { HOME_PATH, LEGAL_PATH } from '#lib/i18n.ts';

export const GET = ({ url }: { url: URL }): Response => {
  const paths = [...Object.values(HOME_PATH), ...Object.values(LEGAL_PATH)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${url.origin}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
