/**
 * Les langues du site. Le français est la langue par défaut, servie à la racine ; l'anglais vit sous /en.
 * Les adresses sont les mêmes dans les deux langues, seul le préfixe change.
 */
export const LANG = { fr: 'fr', en: 'en' } as const;
export type Lang = (typeof LANG)[keyof typeof LANG];
export const LANGS = [LANG.fr, LANG.en] as const satisfies readonly Lang[];
export const DEFAULT_LANG = LANG.fr;

/** L'ancien préfixe du français (avant le 2026-12-10, l'anglais était à la racine) : redirigé. */
export const OLD_FR_PREFIX = '/fr';

/** Un texte affiché, écrit dans chaque langue. Le compilateur refuse une traduction manquante. */
export type Text = Record<Lang, string>;

export const LANG_PREFIX = { fr: '', en: '/en' } as const satisfies Record<Lang, string>;

/** Code de langue complet, pour les balises Open Graph. */
export const LOCALE = { fr: 'fr_FR', en: 'en_GB' } as const satisfies Record<Lang, string>;

/** La langue d'une adresse, déduite de son chemin. */
export const langFromPath = (pathname: string): Lang =>
  pathname === LANG_PREFIX.en || pathname.startsWith(`${LANG_PREFIX.en}/`) ? LANG.en : LANG.fr;

/** Le chemin sans son préfixe de langue : « /en/work » donne « /work ». */
export const stripLang = (pathname: string): string => {
  const rest = langFromPath(pathname) === LANG.en ? pathname.slice(LANG_PREFIX.en.length) : pathname;
  return rest === '' ? '/' : rest;
};

/** Une adresse du site dans une langue : href(LANG.en, '/work') donne « /en/work ». */
export const href = (lang: Lang, path: string): string => {
  const prefix = LANG_PREFIX[lang];
  if (path === '/') return prefix === '' ? '/' : prefix;
  return `${prefix}${path}`;
};

export const otherLang = (lang: Lang): Lang => (lang === LANG.fr ? LANG.en : LANG.fr);

export const LANG_NAME = { fr: 'Français', en: 'English' } as const satisfies Record<Lang, string>;
