/**
 * Les adresses de l'ancien Winnza (site satirique, et avant lui le site sur l'énergie). Elles répondent 410
 * « supprimé définitivement », pour que les moteurs de recherche les retirent vite au lieu de les garder
 * en erreur 404 pendant des mois.
 */
export const GONE_PREFIXES = [
  '/memes', '/personnages', '/images', '/partage', '/sous-titres', '/historique', '/admin',
  '/prix-du-baril', '/taxes', '/carburants', '/electricite', '/recharge', '/solaire', '/etat.json',
] as const;

export const isGone = (pathname: string): boolean =>
  GONE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
