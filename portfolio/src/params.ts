import type { ParamMatcher } from '@sveltejs/kit/params';
import { LANG } from '#lib/i18n.ts';

/**
 * Seul l'anglais a un préfixe d'adresse : le français est servi à la racine. SvelteKit 3 attend un
 * schéma au format Standard Schema : il accepte « en » et refuse tout le reste.
 */
const lang: ParamMatcher<typeof LANG.en> = {
  '~standard': {
    version: 1,
    vendor: 'winnza',
    validate: (value) => (value === LANG.en ? { value: LANG.en } : { issues: [{ message: 'not a language prefix' }] }),
  },
};

export const params = { lang };
