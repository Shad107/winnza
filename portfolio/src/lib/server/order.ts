/**
 * La commande d'un forfait : les questions se posent ICI, sur winnza.eu (décision d'Olivier du
 * 2026-12-10), puis le client part payer sur le lien Stripe du forfait. Les réponses partent au
 * connecteur d'isno.fr, qui les enregistre (admin d'isno.fr, page Prestations) et notifie Olivier dans
 * la charte des autres courriels. Une RÉFÉRENCE les relie au paiement : le lien Stripe la porte
 * (`client_reference_id`). Ce serveur n'a aucune clé Stripe, seulement le secret de cet envoi
 * (SERVICE_REQUEST_URL et SERVICE_REQUEST_SECRET dans son environnement).
 */
import type { Lang } from '../i18n.ts';
import { QUESTION_KIND, questionsOf, type Offer, type Question } from '../content.ts';
import { EMAIL } from './contact.ts';

/** Longueur maximale d'une réponse, selon la forme de la question. */
const MAX_LENGTH = { [QUESTION_KIND.line]: 200, [QUESTION_KIND.text]: 2000, [QUESTION_KIND.choice]: 40 } as const;

export interface OrderInput { values: Record<string, string>; trap: string }

export const readOrder = (form: FormData, offer: Offer): OrderInput => {
  const values: Record<string, string> = {};
  for (const q of questionsOf(offer)) values[q.id] = String(form.get(q.id) ?? '').trim();
  return { values, trap: String(form.get('website') ?? '').trim() };
};

/** Une réponse acceptable : présente si obligatoire, pas trop longue, dans la liste pour un choix. */
const isAnswerValid = (q: Question, v: string): boolean => {
  if (v === '') return q.optional === true;
  if (v.length > MAX_LENGTH[q.kind]) return false;
  if (q.kind === QUESTION_KIND.choice) return (q.options ?? []).some((o) => o.value === v);
  return true;
};

export const isOrderValid = (offer: Offer, o: OrderInput): boolean =>
  questionsOf(offer).every((q) => isAnswerValid(q, o.values[q.id] ?? '')) && EMAIL.test(o.values.email ?? '');

/** Une référence courte et lisible, ex. W261210-K7Q2 : la date, puis quatre caractères au hasard. */
export const orderRef = (now: Date, random: () => number = Math.random): string => {
  const day = now.toISOString().slice(2, 10).replaceAll('-', '');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (let i = 0; i < 4; i++) tail += alphabet[Math.floor(random() * alphabet.length)] ?? 'X';
  return `W${day}-${tail}`;
};

/** L'adresse du paiement : le lien Stripe du forfait, qui porte la référence et l'e-mail déjà rempli. */
export const checkoutUrl = (offer: Offer, lang: Lang, ref: string, email: string): string | null => {
  if (!offer.checkout) return null;
  const url = new URL(offer.checkout[lang]);
  url.searchParams.set('client_reference_id', ref);
  url.searchParams.set('prefilled_email', email);
  url.searchParams.set('locale', lang);
  return url.toString();
};

/** Le libellé lisible d'une réponse : celui de l'option pour un choix, la saisie sinon. */
const shown = (q: Question, v: string): string =>
  q.kind === QUESTION_KIND.choice ? q.options?.find((o) => o.value === v)?.label.fr ?? v : v;

/** Ce qui part au connecteur d'isno.fr : chaque réponse avec son libellé et sa valeur lisibles, en
 *  français (c'est Olivier qui les lit), et la langue du client. */
export const serviceRequest = (offer: Offer, lang: Lang, ref: string, o: OrderInput) => ({
  ref,
  offer: offer.id,
  offerTitle: offer.title.fr,
  lang,
  name: o.values.name ?? '',
  email: o.values.email ?? '',
  answers: questionsOf(offer)
    .filter((q) => q.id !== 'name' && q.id !== 'email' && (o.values[q.id] ?? '') !== '')
    .map((q) => ({ label: q.label.fr, value: shown(q, o.values[q.id] ?? '') })),
});

/** Transmet la demande. Rend false si le serveur n'est pas configuré ou si le connecteur refuse. */
export const sendOrder = async (offer: Offer, lang: Lang, ref: string, o: OrderInput): Promise<boolean> => {
  const { SERVICE_REQUEST_URL, SERVICE_REQUEST_SECRET } = process.env;
  if (!SERVICE_REQUEST_URL || !SERVICE_REQUEST_SECRET) return false;
  const r = await fetch(SERVICE_REQUEST_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${SERVICE_REQUEST_SECRET}`, 'content-type': 'application/json' },
    body: JSON.stringify(serviceRequest(offer, lang, ref, o)),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) console.error(`commande ${ref} : le connecteur répond ${r.status}`);
  return r.ok;
};
