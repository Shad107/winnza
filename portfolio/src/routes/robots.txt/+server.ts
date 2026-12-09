
/** La préversion ne s'indexe pas ; la production, si. */
export const GET = (): Response =>
  new Response(process.env.BETA_CODE ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: https://www.winnza.eu/sitemap.xml\n', {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
