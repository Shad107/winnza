/**
 * Les langues du site. L'anglais est la langue par défaut, servie à la racine ; le français vit sous /fr.
 * Les adresses sont les mêmes dans les deux langues, seul le préfixe change.
 */
export const LANG = { en: 'en', fr: 'fr' } as const;
export type Lang = (typeof LANG)[keyof typeof LANG];
export const LANGS = [LANG.en, LANG.fr] as const satisfies readonly Lang[];
export const DEFAULT_LANG = LANG.en;

/** Un texte affiché, écrit dans chaque langue. Le compilateur refuse une traduction manquante. */
export type Text = Record<Lang, string>;

export const LANG_PREFIX = { en: '', fr: '/fr' } as const satisfies Record<Lang, string>;

/** Code de langue complet, pour les balises Open Graph. */
export const LOCALE = { en: 'en_GB', fr: 'fr_FR' } as const satisfies Record<Lang, string>;

/** La langue d'une adresse, déduite de son chemin. */
export const langFromPath = (pathname: string): Lang =>
  pathname === LANG_PREFIX.fr || pathname.startsWith(`${LANG_PREFIX.fr}/`) ? LANG.fr : LANG.en;

/** Le chemin sans son préfixe de langue : « /fr/work » donne « /work ». */
export const stripLang = (pathname: string): string => {
  const rest = langFromPath(pathname) === LANG.fr ? pathname.slice(LANG_PREFIX.fr.length) : pathname;
  return rest === '' ? '/' : rest;
};

/** Une adresse du site dans une langue : href(LANG.fr, '/work') donne « /fr/work ». */
export const href = (lang: Lang, path: string): string => {
  const prefix = LANG_PREFIX[lang];
  if (path === '/') return prefix === '' ? '/' : prefix;
  return `${prefix}${path}`;
};

export const otherLang = (lang: Lang): Lang => (lang === LANG.en ? LANG.fr : LANG.en);

export const LANG_NAME = { en: 'English', fr: 'Français' } as const satisfies Record<Lang, string>;
