import { fail } from '@sveltejs/kit';
import { allowed, CONTACT_RESULT, isValid, readContact, sendContact } from '#lib/server/contact.ts';
import type { Actions } from './$types';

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
