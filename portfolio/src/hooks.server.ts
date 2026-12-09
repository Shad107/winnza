import type { Handle } from '@sveltejs/kit/hooks';
import { langFromPath, OLD_FR_PREFIX } from '#lib/i18n.ts';
import { GATE_COOKIE, GATE_PATH, cookieMatches } from '#lib/gate.ts';
import { isGone } from '#lib/gone.ts';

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

  // les anciennes adresses françaises /fr/... pointent désormais sur la racine
  const p = event.url.pathname;
  if (p === OLD_FR_PREFIX || p.startsWith(`${OLD_FR_PREFIX}/`)) {
    return new Response(null, { status: 301, headers: { location: (p.slice(OLD_FR_PREFIX.length) || '/') + event.url.search } });
  }

  if (isGone(event.url.pathname)) {
    return new Response('Cette page a été supprimée. / This page has been removed.', {
      status: 410,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const response = await resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
  if (code) response.headers.set('x-robots-tag', 'noindex, nofollow');
  return response;
};
