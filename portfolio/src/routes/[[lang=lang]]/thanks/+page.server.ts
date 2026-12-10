import { OFFERS } from '#lib/content.ts';
import type { PageServerLoad } from './$types';

/** Le forfait payé (?offer=, posé par le lien Stripe) : la page dit ce qui suit pour celui-là. Un
 *  identifiant inconnu n'est pas une erreur, la page garde son message général. */
export const load: PageServerLoad = ({ url }) => ({
  offer: OFFERS.find((o) => o.id === url.searchParams.get('offer'))?.id,
});
