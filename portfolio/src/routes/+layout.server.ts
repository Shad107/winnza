import type { LayoutServerLoad } from './$types';

/**
 * Aucun JavaScript côté navigateur : le site est rendu par le serveur, les menus sont en CSS et le
 * formulaire de contact se poste normalement. Mesuré le 2026-12-10 : l'hydratation coûtait 1,75 s de
 * blocage sur mobile (Lighthouse), pour rien.
 */
export const csr = false;

export const load: LayoutServerLoad = ({ locals }) => ({ lang: locals.lang });
