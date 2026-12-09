/**
 * Tout le contenu du portfolio, déclaré une fois, dans les deux langues. Les pages ne contiennent aucun
 * texte : elles lisent ce fichier. Ajouter une réalisation, c'est ajouter une entrée à WORK.
 */
import type { Text } from './i18n.ts';

/** Les familles de réalisations. Le libellé affiché vient de KIND_LABEL. */
export const KIND = { board: 'board', firmware: 'firmware', website: 'website', software: 'software' } as const;
export type Kind = (typeof KIND)[keyof typeof KIND];

export const KIND_LABEL = {
  board: { fr: 'Carte électronique', en: 'Circuit board' },
  firmware: { fr: 'Firmware', en: 'Firmware' },
  website: { fr: 'Site web', en: 'Website' },
  software: { fr: 'Logiciel', en: 'Software' },
} as const satisfies Record<Kind, Text>;

export interface Link { label: Text; href: string }

export interface Work {
  id: string;
  kind: Kind;
  title: string;
  summary: Text;
  stack: readonly string[];
  image: { src: string; alt: Text };
  links: readonly Link[];
}

/** L'acronyme : une lettre du nom par ligne, comme le brochage d'un connecteur. */
export const ACRONYM = [
  { letter: 'W', word: 'Web' },
  { letter: 'I', word: 'IoT' },
  { letter: 'N', word: 'Nodes' },
  { letter: 'N', word: 'Networks' },
  { letter: 'Z', word: 'Zero-cloud' },
  { letter: 'A', word: 'Automation' },
] as const;

export const SITE = {
  name: 'Winnza',
  owner: 'Olivier Delafosse',
  email: 'olivier@isno.fr',
  github: 'https://github.com/Shad107',
  tagline: {
    fr: 'Sites web, cartes électroniques et domotique sans cloud.',
    en: 'Websites, circuit boards and cloud-free home automation.',
  },
  intro: {
    fr: "Je conçois des sites rapides et des objets connectés qui marchent sans abonnement : du schéma de la carte jusqu'à la page qui la vend. Chaque réalisation ci-dessous est en ligne ou dans un dépôt public, vous pouvez tout vérifier.",
    en: 'I build fast websites and connected devices that work without a subscription: from the board schematic to the page that sells it. Every project below is live or in a public repository, so you can check everything.',
  },
  metaDescription: {
    fr: 'Olivier Delafosse : création de sites web, conception de cartes électroniques ESP32 et radio, firmware et domotique locale Home Assistant.',
    en: 'Olivier Delafosse: website development, ESP32 and radio circuit board design, firmware and local Home Assistant automation.',
  },
} as const;

export const SERVICES = [
  {
    id: 'web',
    title: { fr: 'Sites web', en: 'Websites' },
    body: {
      fr: 'Sites vitrines et boutiques en ligne, rendus côté serveur pour être rapides et bien référencés. Sans service tiers ni bandeau de cookies quand c’est possible. Hébergement et suivi si vous le souhaitez.',
      en: 'Business sites and online shops, server-rendered so they load fast and rank well. No third-party trackers and no cookie banner where possible. Hosting and upkeep if you want them.',
    },
  },
  {
    id: 'boards',
    title: { fr: 'Cartes électroniques', en: 'Circuit boards' },
    body: {
      fr: 'Du cahier des charges à la carte assemblée : schéma et routage sous KiCad, radio sub-GHz, fabrication et assemblage chez JLCPCB, du prototype à la petite série.',
      en: 'From requirements to an assembled board: KiCad schematic and layout, sub-GHz radio, fabrication and assembly at JLCPCB, from prototype to small batch.',
    },
  },
  {
    id: 'firmware',
    title: { fr: 'Firmware et domotique', en: 'Firmware and home automation' },
    body: {
      fr: 'Firmware ESP32, intégration Home Assistant en local, et rétro-ingénierie des protocoles radio ou des bus d’appareils existants pour les rendre pilotables.',
      en: 'ESP32 firmware, local Home Assistant integration, and reverse engineering of radio protocols or device buses so existing equipment can be controlled.',
    },
  },
] as const satisfies readonly { id: string; title: Text; body: Text }[];

export const WORK = [
  {
    id: 'isno-super',
    kind: KIND.board,
    title: 'ISNO Super',
    summary: {
      fr: 'Carte radio open hardware : un ESP32-S3 et deux CC1101 sur 433 et 868 MHz. Conçue de bout en bout, fabriquée chez JLCPCB et vendue sur isno.fr. Licence CERN-OHL-S.',
      en: 'Open hardware radio board: one ESP32-S3 and two CC1101 on 433 and 868 MHz. Designed end to end, built by JLCPCB and sold on isno.fr. CERN-OHL-S licence.',
    },
    stack: ['KiCad', 'ESP32-S3', 'CC1101', 'RF'],
    image: { src: '/work/super.webp', alt: { fr: 'La carte ISNO Super assemblée, antenne SMA en haut', en: 'The assembled ISNO Super board, SMA antenna on top' } },
    links: [
      { label: { fr: 'Sources matérielles', en: 'Hardware sources' }, href: 'https://github.com/Isno-Open/OpenSuperRF' },
      { label: { fr: 'Sur isno.fr', en: 'On isno.fr' }, href: 'https://www.isno.fr/projets/openprofalux' },
    ],
  },
  {
    id: 'openprofalux',
    kind: KIND.firmware,
    title: 'OpenProfalux',
    summary: {
      fr: 'Firmware libre qui pilote les volets Profalux, Somfy RTS et les portails CAME depuis Home Assistant, en local. Le protocole radio des télécommandes a été retrouvé par rétro-ingénierie.',
      en: 'Open firmware that drives Profalux and Somfy RTS shutters and CAME gates from Home Assistant, locally. The remote controls’ radio protocol was recovered by reverse engineering.',
    },
    stack: ['ESP32', 'C++', 'MQTT', 'Home Assistant'],
    image: { src: '/work/openprofalux.webp', alt: { fr: 'L’interface web embarquée d’OpenProfalux', en: 'OpenProfalux’s built-in web interface' } },
    links: [{ label: { fr: 'Dépôt GitHub', en: 'GitHub repository' }, href: 'https://github.com/Isno-Open/OpenProfalux' }],
  },
  {
    id: 'openxtraflame',
    kind: KIND.firmware,
    title: 'OpenXtraflame',
    summary: {
      fr: 'Firmware ESP32 pour poêles à granulés Extraflame et Micronova : un pont MQTT local vers Home Assistant, à partir des registres du poêle décodés un par un.',
      en: 'ESP32 firmware for Extraflame and Micronova pellet stoves: a local MQTT bridge to Home Assistant, built on the stove registers decoded one by one.',
    },
    stack: ['ESP32', 'Micronova', 'MQTT', 'Home Assistant'],
    image: { src: '/work/xtraflame.webp', alt: { fr: 'La carte du module Wi-Fi d’un poêle Extraflame', en: 'The Wi-Fi module board of an Extraflame stove' } },
    links: [{ label: { fr: 'Dépôt GitHub', en: 'GitHub repository' }, href: 'https://github.com/Isno-Open/OpenXtraflame' }],
  },
  {
    id: 'isno',
    kind: KIND.website,
    title: 'isno.fr',
    summary: {
      fr: 'Site et boutique en rendu serveur, paiement Stripe, comptabilité Dolibarr reliée par un connecteur maison, mesure d’audience sans cookie.',
      en: 'Server-rendered site and shop, Stripe payments, Dolibarr accounting wired through a custom connector, cookie-free analytics.',
    },
    stack: ['Astro', 'Stripe', 'Dolibarr', 'Matomo'],
    image: { src: '/work/isno.webp', alt: { fr: 'La page d’accueil d’isno.fr', en: 'The isno.fr home page' } },
    links: [{ label: { fr: 'Voir le site', en: 'Visit the site' }, href: 'https://www.isno.fr/' }],
  },
  {
    id: 'coreprose',
    kind: KIND.software,
    title: 'CoreProse',
    summary: {
      fr: 'Service qui repère les sujets qui montent et rédige des articles dont chaque affirmation cite sa source, vérifiable en un clic.',
      en: 'A service that spots rising topics and writes articles in which every claim cites its source, checkable in one click.',
    },
    stack: ['Nuxt', 'LLM', 'Qdrant'],
    image: { src: '/work/coreprose.webp', alt: { fr: 'La page d’accueil de CoreProse', en: 'The CoreProse home page' } },
    links: [{ label: { fr: 'Voir le site', en: 'Visit the site' }, href: 'https://coreprose.com/' }],
  },
  {
    id: 'gabie',
    kind: KIND.website,
    title: 'Ambulances Gabie',
    summary: {
      fr: 'Site vitrine d’une entreprise d’ambulances du Val-de-Marne : thème WordPress à blocs écrit sur mesure, aucun service tiers ni cookie, référencement local.',
      en: 'Business site for an ambulance company near Paris: custom block-based WordPress theme, no third-party services or cookies, local SEO.',
    },
    stack: ['WordPress', 'Gutenberg', 'SEO local'],
    image: { src: '/work/gabie.webp', alt: { fr: 'La page d’accueil d’Ambulances Gabie', en: 'The Ambulances Gabie home page' } },
    links: [{ label: { fr: 'Voir le site', en: 'Visit the site' }, href: 'https://www.ambulances-gabie.fr/' }],
  },
  {
    id: 'ccservice',
    kind: KIND.website,
    title: 'CCService',
    summary: {
      fr: 'Boutique de pièces détachées Dometic et Truma pour camping-cars : recherche par marque et par appareil, refonte complète.',
      en: 'Online shop for Dometic and Truma motorhome spare parts: search by brand and appliance, full redesign.',
    },
    stack: ['WordPress', 'WooCommerce'],
    image: { src: '/work/ccservice.webp', alt: { fr: 'La page d’accueil de CCService', en: 'The CCService home page' } },
    links: [{ label: { fr: 'Voir le site', en: 'Visit the site' }, href: 'https://www.ccservice.fr/' }],
  },
  {
    id: 'victron',
    kind: KIND.software,
    title: 'Batterie Victron',
    summary: {
      fr: 'Pilotage d’une batterie domestique Victron par Node-RED : charge selon les tarifs du jour, revente du surplus, décisions affichées dans Home Assistant.',
      en: 'Control of a Victron home battery with Node-RED: charging by the day’s prices, selling the surplus, decisions shown in Home Assistant.',
    },
    stack: ['Node-RED', 'Victron GX', 'Home Assistant'],
    image: { src: '/work/victron.webp', alt: { fr: 'L’article qui décrit le pilotage de la batterie', en: 'The article describing the battery control' } },
    links: [
      { label: { fr: 'L’article', en: 'The write-up' }, href: 'https://www.isno.fr/projets/batterie-victron-node-red-home-assistant-3erl' },
      { label: { fr: 'Dépôt GitHub', en: 'GitHub repository' }, href: 'https://github.com/Isno-Open/victron-dess-3erl' },
    ],
  },
] as const satisfies readonly Work[];

/** Les textes de l'interface (titres de section, boutons, pied de page). */
export const UI = {
  servicesTitle: { fr: 'Ce que je fais', en: 'What I do' },
  workTitle: { fr: 'Réalisations', en: 'Selected work' },
  workIntro: {
    fr: 'Des projets en production, à moi ou à des clients.',
    en: 'Projects in production, my own or for clients.',
  },
  contactTitle: { fr: 'Un projet ?', en: 'Got a project?' },
  contactBody: {
    fr: 'Décrivez-le en quelques lignes : ce qu’il doit faire, pour qui, et pour quand. Je réponds avec une première estimation, gratuitement.',
    en: 'Describe it in a few lines: what it should do, for whom, and by when. I reply with a first estimate, free of charge.',
  },
  contactButton: { fr: 'M’écrire', en: 'Email me' },
  pinout: { fr: 'Brochage', en: 'Pinout' },
  legal: { fr: 'Mentions légales', en: 'Legal notice' },
  otherLang: { fr: 'English', en: 'Français' },
  home: { fr: 'Accueil', en: 'Home' },
} as const satisfies Record<string, Text>;

export const LEGAL = {
  title: { fr: 'Mentions légales', en: 'Legal notice' },
  publisher: {
    fr: 'Éditeur : Olivier Delafosse, entrepreneur individuel, SIREN 538 125 550, RCS Meaux.',
    en: 'Publisher: Olivier Delafosse, sole trader, SIREN 538 125 550, registered in Meaux (France).',
  },
  host: {
    fr: 'Hébergement : OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.',
    en: 'Hosting: OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.',
  },
  privacy: {
    fr: 'Ce site ne dépose aucun cookie de suivi et ne charge aucun service tiers.',
    en: 'This site sets no tracking cookies and loads no third-party services.',
  },
} as const satisfies Record<string, Text>;
