/**
 * La commande d'un forfait : les questions se posent ICI, sur winnza.eu (décision d'Olivier du
 * 2026-12-10), puis le client part payer sur le lien Stripe du forfait. Les réponses partent au
 * connecteur d'isno.fr, qui les enregistre (admin d'isno.fr, page Prestations) et notifie Olivier dans
 * la charte des autres courriels. Une RÉFÉRENCE les relie au paiement : le lien Stripe la porte
 * (`client_reference_id`). Ce serveur n'a aucune clé Stripe, seulement le secret de cet envoi
 * (SERVICE_REQUEST_URL et SERVICE_REQUEST_SECRET dans son environnement).
 *
 * Les documents joints (cahier des charges, dossier technique, photos) partent dans le MÊME envoi : la
 * demande et ses fichiers sont enregistrés ensemble ou pas du tout. Ce qu'on peut joindre, c'est le
 * connecteur qui le décide et le publie ; ce serveur le lit (`fileRules`), il n'en garde pas de copie.
 */
import type { Lang } from '../i18n.ts';
import { QUESTION_KIND, questionsOf, type Offer, type Question } from '../content.ts';
import { EMAIL } from './contact.ts';
import { clamdVersion, SCAN, scanFile, type ScanVerdict } from './clamd.ts';

/** Longueur maximale d'une réponse, selon la forme de la question. */
const MAX_LENGTH = { [QUESTION_KIND.line]: 200, [QUESTION_KIND.text]: 2000, [QUESTION_KIND.choice]: 40 } as const;

export interface OrderInput { values: Record<string, string>; trap: string; files: File[] }

/** Le nom du champ des documents, dans le formulaire comme dans l'envoi au connecteur. */
export const FILES_FIELD = 'files';

export const readOrder = (form: FormData, offer: Offer): OrderInput => {
  const values: Record<string, string> = {};
  for (const q of questionsOf(offer)) values[q.id] = String(form.get(q.id) ?? '').trim();
  // un champ de fichier laissé vide arrive comme un fichier sans nom ni contenu : ce n'est pas un document
  const files = form.getAll(FILES_FIELD).filter((f): f is File => typeof f !== 'string' && (f.size > 0 || f.name !== ''));
  return { values, trap: String(form.get('website') ?? '').trim(), files };
};

/** Ce qu'une commande peut joindre, tel que le connecteur le publie. */
export interface FileRules { maxFiles: number; maxFileBytes: number; maxTotalBytes: number; extensions: readonly string[] }

const isFileRules = (x: unknown): x is FileRules => {
  const r = x as Partial<FileRules> | null;
  return typeof r === 'object' && r !== null
    && [r.maxFiles, r.maxFileBytes, r.maxTotalBytes].every((n) => typeof n === 'number' && Number.isFinite(n) && n > 0)
    && Array.isArray(r.extensions) && r.extensions.every((e) => typeof e === 'string');
};

let rulesCache: { at: number; rules: FileRules } | null = null;
const RULES_TTL_MS = 10 * 60 * 1000;

/** Les règles des documents, lues sur le connecteur (cache de 10 minutes). null s'il ne répond pas ou
 *  répond autre chose : le formulaire n'offre alors pas de documents, plutôt que des limites inventées. */
export const fileRules = async (now = Date.now()): Promise<FileRules | null> => {
  if (rulesCache && now - rulesCache.at < RULES_TTL_MS) return rulesCache.rules;
  const base = process.env.SERVICE_REQUEST_URL;
  if (!base) return null;
  try {
    const r = await fetch(`${base}/rules`, { signal: AbortSignal.timeout(5_000) });
    const rules: unknown = r.ok ? await r.json() : null;
    if (!isFileRules(rules)) return null;
    rulesCache = { at: now, rules };
    return rules;
  } catch {
    return null;
  }
};

/** Les documents respectent-ils les règles ? Sans règles (connecteur muet), aucun document n'est admis. */
export const areFilesValid = (files: readonly { name: string; size: number }[], rules: FileRules | null): boolean => {
  if (files.length === 0) return true;
  if (rules === null || files.length > rules.maxFiles) return false;
  let total = 0;
  for (const f of files) {
    const ext = (f.name.match(/\.([a-z0-9]+)$/i)?.[1] ?? '').toLowerCase();
    if (!rules.extensions.includes(ext) || f.size === 0 || f.size > rules.maxFileBytes) return false;
    total += f.size;
  }
  return total <= rules.maxTotalBytes;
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
export const serviceRequest = (offer: Offer, lang: Lang, ref: string, o: OrderInput, scan = '') => ({
  ref,
  // le moteur et les signatures qui ont analysé les documents (vide sans document), montré dans l'admin
  scan,
  offer: offer.id,
  offerTitle: offer.title.fr,
  lang,
  name: o.values.name ?? '',
  email: o.values.email ?? '',
  answers: questionsOf(offer)
    .filter((q) => q.id !== 'name' && q.id !== 'email' && (o.values[q.id] ?? '') !== '')
    .map((q) => ({ label: q.label.fr, value: shown(q, o.values[q.id] ?? '') })),
});

/** L'envoi d'une commande au connecteur, en une forme : la demande en JSON, puis les documents. */
export const orderForm = (offer: Offer, lang: Lang, ref: string, o: OrderInput, scan = ''): FormData => {
  const fd = new FormData();
  fd.set('request', JSON.stringify(serviceRequest(offer, lang, ref, o, scan)));
  for (const f of o.files) fd.append(FILES_FIELD, f, f.name);
  return fd;
};

/** Ce qu'est devenu l'envoi. */
export const SEND = { sent: 'sent', filesRefused: 'files-refused', failed: 'failed' } as const;
export type SendOutcome = (typeof SEND)[keyof typeof SEND];

/** Transmet la demande et ses documents. Un 400 du connecteur qui porte des documents est un refus de
 *  documents (ses réponses ont déjà passé le même contrôle ici) ; tout le reste est un échec. */
export const sendOrder = async (offer: Offer, lang: Lang, ref: string, o: OrderInput, scan = ''): Promise<SendOutcome> => {
  const { SERVICE_REQUEST_URL, SERVICE_REQUEST_SECRET } = process.env;
  if (!SERVICE_REQUEST_URL || !SERVICE_REQUEST_SECRET) return SEND.failed;
  const r = await fetch(SERVICE_REQUEST_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${SERVICE_REQUEST_SECRET}` },
    body: orderForm(offer, lang, ref, o, scan),
    signal: AbortSignal.timeout(60_000),
  });
  if (r.ok) return SEND.sent;
  console.error(`commande ${ref} : le connecteur répond ${r.status} ${await r.text().catch(() => '')}`);
  return r.status === 400 && o.files.length > 0 ? SEND.filesRefused : SEND.failed;
};

/** Ce que l'antivirus dit des documents d'une commande. */
export interface FilesScan { verdict: ScanVerdict; engine: string }

/** Analyse chaque document par clamd. Le premier refus l'emporte ; un clamd en panne refuse aussi
 *  (`unavailable`) : un document non analysé ne part jamais. Sans document, rien à analyser. */
export const scanOrderFiles = async (files: readonly File[], ref: string): Promise<FilesScan> => {
  if (files.length === 0) return { verdict: SCAN.clean, engine: '' };
  for (const f of files) {
    const r = await scanFile(new Uint8Array(await f.arrayBuffer()));
    if (r.verdict !== SCAN.clean) {
      console.error(`commande ${ref} : document ${JSON.stringify(f.name)} ${r.verdict} (${r.detail})`);
      return { verdict: r.verdict, engine: '' };
    }
  }
  // la version se lit APRÈS les analyses : c'est celle qui a jugé (ou presque, à une mise à jour près)
  return { verdict: SCAN.clean, engine: (await clamdVersion()) ?? 'ClamAV' };
};
