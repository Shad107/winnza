import type { ParamMatcher } from '@sveltejs/kit/params';
import { LANG } from '#lib/i18n.ts';

/**
 * Seul le français a un préfixe d'adresse : l'anglais est servi à la racine. SvelteKit 3 attend un
 * schéma au format Standard Schema : il accepte « fr » et refuse tout le reste.
 */
const lang: ParamMatcher<typeof LANG.fr> = {
  '~standard': {
    version: 1,
    vendor: 'winnza',
    validate: (value) => (value === LANG.fr ? { value: LANG.fr } : { issues: [{ message: 'not a language prefix' }] }),
  },
};

export const params = { lang };
