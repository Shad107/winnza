import { fail, redirect } from '@sveltejs/kit';
import { href } from '#lib/i18n.ts';
import { CHECKOUT_ORIGIN, OFFERS, PATH } from '#lib/content.ts';
import { CONTACT_RESULT } from '#lib/contact-result.ts';
import { allowed } from '#lib/server/contact.ts';
import { checkoutUrl, isOrderValid, orderRef, readOrder, sendOrder } from '#lib/server/order.ts';
import type { Actions, PageServerLoad } from './$types';

/** Le forfait commandé (?offer=) : seul un forfait payable en ligne a une page de commande. */
const payableOffer = (url: URL) => OFFERS.find((o) => o.id === url.searchParams.get('offer') && 'checkout' in o);

export const load: PageServerLoad = ({ url, locals }) => {
  const offer = payableOffer(url);
  if (!offer) redirect(303, href(locals.lang, PATH.pricing));
  return { offer: offer.id };
};

export const actions: Actions = {
  default: async ({ request, url, locals, getClientAddress }) => {
    const offer = payableOffer(url);
    if (!offer) redirect(303, href(locals.lang, PATH.pricing));
    const o = readOrder(await request.formData(), offer);
    // un robot remplit le champ caché : on le renvoie aux tarifs, sans rien envoyer
    if (o.trap) redirect(303, href(locals.lang, PATH.pricing));
    if (!isOrderValid(offer, o)) return fail(400, { result: CONTACT_RESULT.invalid, values: o.values });
    if (!allowed(getClientAddress())) return fail(429, { result: CONTACT_RESULT.failed, values: o.values });
    const ref = orderRef(new Date());
    const pay = checkoutUrl(offer, locals.lang, ref, o.values.email ?? '');
    // Sans les réponses chez Olivier, pas de paiement : il ne saurait pas quoi faire de la commande.
    let sent = false;
    try { sent = await sendOrder(offer, locals.lang, ref, o); } catch (e) { console.error('commande : envoi impossible', e); }
    if (!sent || pay === null) return fail(503, { result: CONTACT_RESULT.failed, values: o.values });
    redirect(303, pay, { external: [CHECKOUT_ORIGIN] });
  },
};
