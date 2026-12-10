import { fail, redirect } from '@sveltejs/kit';
import { href } from '#lib/i18n.ts';
import { CHECKOUT_ORIGIN, OFFERS, PATH } from '#lib/content.ts';
import { CONTACT_RESULT } from '#lib/contact-result.ts';
import { allowed } from '#lib/server/contact.ts';
import { areFilesValid, checkoutUrl, fileRules, isOrderValid, orderRef, readOrder, scanOrderFiles, SEND, sendOrder } from '#lib/server/order.ts';
import { SCAN } from '#lib/server/clamd.ts';
import type { Actions, PageServerLoad } from './$types';

/** Le forfait commandé (?offer=) : seul un forfait payable en ligne a une page de commande. */
const payableOffer = (url: URL) => OFFERS.find((o) => o.id === url.searchParams.get('offer') && 'checkout' in o);

export const load: PageServerLoad = async ({ url, locals }) => {
  const offer = payableOffer(url);
  if (!offer) redirect(303, href(locals.lang, PATH.pricing));
  return { offer: offer.id, rules: await fileRules() };
};

export const actions: Actions = {
  default: async ({ request, url, locals, getClientAddress }) => {
    const offer = payableOffer(url);
    if (!offer) redirect(303, href(locals.lang, PATH.pricing));
    const o = readOrder(await request.formData(), offer);
    // un robot remplit le champ caché : on le renvoie aux tarifs, sans rien envoyer
    if (o.trap) redirect(303, href(locals.lang, PATH.pricing));
    // les fichiers ne reviennent pas avec le formulaire : on dit seulement s'il y en avait
    const hadFiles = o.files.length > 0;
    if (!isOrderValid(offer, o)) return fail(400, { result: CONTACT_RESULT.invalid, values: o.values, hadFiles });
    if (!areFilesValid(o.files, await fileRules())) return fail(400, { result: CONTACT_RESULT.filesRefused, values: o.values, hadFiles });
    if (!allowed(getClientAddress())) return fail(429, { result: CONTACT_RESULT.failed, values: o.values, hadFiles });
    const ref = orderRef(new Date());
    // L'antivirus, AVANT tout envoi : un document refusé ou non analysé ne quitte pas ce serveur.
    const scan = await scanOrderFiles(o.files, ref);
    if (scan.verdict === SCAN.infected) return fail(400, { result: CONTACT_RESULT.filesInfected, values: o.values, hadFiles });
    if (scan.verdict !== SCAN.clean) return fail(503, { result: CONTACT_RESULT.scanUnavailable, values: o.values, hadFiles });
    const pay = checkoutUrl(offer, locals.lang, ref, o.values.email ?? '');
    // Sans les réponses chez Olivier, pas de paiement : il ne saurait pas quoi faire de la commande.
    let sent: string = SEND.failed;
    try { sent = await sendOrder(offer, locals.lang, ref, o, scan.engine); } catch (e) { console.error('commande : envoi impossible', e); }
    if (sent === SEND.filesRefused) return fail(400, { result: CONTACT_RESULT.filesRefused, values: o.values, hadFiles });
    if (sent !== SEND.sent || pay === null) return fail(503, { result: CONTACT_RESULT.failed, values: o.values, hadFiles });
    redirect(303, pay, { external: [CHECKOUT_ORIGIN] });
  },
};
