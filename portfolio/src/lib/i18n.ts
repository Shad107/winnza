/** Les langues du site. Le français est la langue par défaut, servie à la racine ; l'anglais vit sous /en. */
export const LANG = { fr: 'fr', en: 'en' } as const;
export type Lang = (typeof LANG)[keyof typeof LANG];

/** Un texte affiché, écrit dans chaque langue. Le compilateur refuse une traduction manquante. */
export type Text = Record<Lang, string>;

/** Préfixe d'URL de chaque langue : la page d'accueil anglaise est /en, la française est /. */
export const LANG_PREFIX = { fr: '', en: '/en' } as const satisfies Record<Lang, string>;

/** La langue d'une adresse, déduite de son chemin. */
export const langFromPath = (pathname: string): Lang =>
  pathname === LANG_PREFIX.en || pathname.startsWith(`${LANG_PREFIX.en}/`) ? LANG.en : LANG.fr;

/** Adresse de la page d'accueil et des mentions légales dans chaque langue. */
export const HOME_PATH = { fr: '/', en: '/en' } as const satisfies Record<Lang, string>;
export const LEGAL_PATH = { fr: '/mentions-legales', en: '/en/legal-notice' } as const satisfies Record<Lang, string>;

/** L'autre langue, pour le lien de bascule. */
export const otherLang = (lang: Lang): Lang => (lang === LANG.fr ? LANG.en : LANG.fr);
