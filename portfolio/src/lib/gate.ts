/**
 * Porte d'accès de la préversion (beta.winnza.eu), sur le modèle de beta.isno.fr : on entre une fois par
 * /entrer?code=..., qui pose un cookie de 30 jours ; sans lui, tout répond 403. Le code vit dans la variable
 * d'environnement BETA_CODE ; si elle est absente, la porte est ouverte (c'est le cas de la production).
 */
import { createHash, timingSafeEqual } from 'node:crypto';

export const GATE_COOKIE = 'winnza_beta';
export const GATE_PATH = '/entrer';
export const GATE_MAX_AGE = 60 * 60 * 24 * 30;

/** Le cookie porte l'empreinte du code, jamais le code : changer le code ferme tous les accès. */
export const gateToken = (code: string): string => createHash('sha256').update(`winnza-beta:${code}`).digest('hex');

const same = (a: string, b: string): boolean => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const codeMatches = (given: string | null, code: string): boolean => given !== null && same(given, code);
export const cookieMatches = (cookie: string | undefined, code: string): boolean =>
  cookie !== undefined && same(cookie, gateToken(code));
