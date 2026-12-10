import { fail } from '@sveltejs/kit';
import { allowed, CONTACT_RESULT, isValid, readContact, sendContact } from '#lib/server/contact.ts';
import { OFFERS } from '#lib/content.ts';
import type { Actions, PageServerLoad } from './$types';

/** Le forfait choisi sur la page Tarifs (?offer=), s'il existe : il préremplit le formulaire. */
export const load: PageServerLoad = ({ url }) => ({
  offer: OFFERS.find((o) => o.id === url.searchParams.get('offer'))?.id,
});

export const actions: Actions = {
  default: async ({ request, getClientAddress }) => {
    const c = readContact(await request.formData());
    // un robot remplit le champ caché : on fait comme si tout allait bien, sans rien envoyer
    if (c.trap) return { result: CONTACT_RESULT.sent };
    if (!isValid(c)) return fail(400, { result: CONTACT_RESULT.invalid, values: c });
    if (!allowed(getClientAddress())) return fail(429, { result: CONTACT_RESULT.failed, values: c });
    try {
      return (await sendContact(c)) ? { result: CONTACT_RESULT.sent } : fail(503, { result: CONTACT_RESULT.failed, values: c });
    } catch (e) {
      console.error('contact: envoi impossible', e);
      return fail(502, { result: CONTACT_RESULT.failed, values: c });
    }
  },
};
