import { redirect, error } from '@sveltejs/kit';
import { GATE_COOKIE, GATE_MAX_AGE, codeMatches, gateToken } from '#lib/gate.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url, cookies }) => {
  const code = process.env.BETA_CODE;
  if (!code) redirect(303, '/');
  if (!codeMatches(url.searchParams.get('code'), code)) error(403, 'Code refusé.');
  cookies.set(GATE_COOKIE, gateToken(code), { path: '/', httpOnly: true, secure: true, sameSite: 'lax', maxAge: GATE_MAX_AGE });
  redirect(303, '/');
};
