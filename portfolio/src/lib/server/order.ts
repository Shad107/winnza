/**
 * La commande d'un forfait : les questions se posent ICI, sur winnza.eu (décision d'Olivier du
 * 2026-12-10), puis le client part payer sur le lien Stripe du forfait. Les réponses partent à Olivier
 * par courriel, avec une RÉFÉRENCE que le lien Stripe porte aussi (`client_reference_id`) : la
 * facture du paiement et les réponses se retrouvent par elle. Le serveur n'a aucune clé Stripe.
 */
import type { Lang } from '../i18n.ts';
import { QUESTION_KIND, questionsOf, type Offer, type Question } from '../content.ts';
import { EMAIL } from './contact.ts';
import { sendToOwner } from './mail.ts';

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

/** Le courriel à Olivier : toutes les réponses, en français, et la référence à retrouver sur la facture. */
export const orderMail = (offer: Offer, lang: Lang, ref: string, o: OrderInput) => {
  const lines = questionsOf(offer)
    .filter((q) => (o.values[q.id] ?? '') !== '')
    .map((q) => `${q.label.fr} : ${shown(q, o.values[q.id] ?? '')}`);
  return {
    replyTo: `${o.values.name} <${o.values.email}>`,
    subject: `Winnza : commande ${ref}, ${offer.title.fr}, ${o.values.name}`,
    text:
      `Réponses avant paiement, référence ${ref} (site en ${lang}).\n` +
      `Le client part maintenant payer sur Stripe ; le paiement confirmé arrive par la facture ISNO, qui porte la même référence.\n\n` +
      `${lines.join('\n')}\n`,
  };
};

export const sendOrder = (offer: Offer, lang: Lang, ref: string, o: OrderInput): Promise<boolean> =>
  sendToOwner(orderMail(offer, lang, ref, o));
