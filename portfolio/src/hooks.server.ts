import type { Handle } from '@sveltejs/kit/hooks';
import { langFromPath } from '#lib/i18n.ts';
import { GATE_COOKIE, GATE_PATH, cookieMatches } from '#lib/gate.ts';

export const handle: Handle = async ({ event, resolve }) => {
  const code = process.env.BETA_CODE;
  const lang = langFromPath(event.url.pathname);
  event.locals.lang = lang;

  if (code) {
    const open = event.url.pathname === GATE_PATH || cookieMatches(event.cookies.get(GATE_COOKIE), code);
    if (!open) {
      return new Response('Accès réservé. / Private preview.', {
        status: 403,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow' },
      });
    }
  }

  const response = await resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
  if (code) response.headers.set('x-robots-tag', 'noindex, nofollow');
  return response;
};
