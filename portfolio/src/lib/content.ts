/**
 * Tout le contenu du site, déclaré une fois, dans les deux langues. Les pages ne contiennent aucun texte :
 * elles lisent ce fichier. Ajouter une réalisation, c'est ajouter une entrée à WORK.
 * Règle : rien d'invérifiable. Chaque fait cité ici se constate en ligne ou dans un dépôt public.
 */
import type { Lang, Text } from './i18n.ts';

/* ------------------------------------------------------------------ identité */

export const SITE = {
  name: 'Winnza',
  owner: 'Olivier Delafosse',
  email: 'olivier@isno.fr',
  /** L'adresse de l'établissement de l'EI (validée par Olivier le 2026-12-10), dite dans les mentions légales et les CGV. */
  address: '8 rue Robert Schuman, 77500 Chelles',
  github: 'https://github.com/Shad107',
  url: 'https://www.winnza.eu',
  area: { en: 'Paris area, France', fr: 'Région parisienne' },
  tagline: {
    en: 'Web development and electronics design studio',
    fr: 'Création de sites web et de cartes électroniques',
  },
  description: {
    en: 'Studio near Paris: fast websites and online shops, ESP32 and sub-GHz radio circuit boards, firmware and local Home Assistant integrations.',
    fr: 'Studio près de Paris : sites et boutiques rapides, cartes électroniques ESP32 et radio sub-GHz, firmware et intégrations Home Assistant en local.',
  },
} as const;

/** L'image de partage des pages sans image propre, dans chaque langue. */
export const OG_IMAGE = { fr: '/og.png', en: '/og-en.png' } as const satisfies Text;

/** L'acronyme du nom, lettre par lettre. */
export const ACRONYM = [
  { letter: 'W', word: 'Web' },
  { letter: 'I', word: 'IoT' },
  { letter: 'N', word: 'Nodes' },
  { letter: 'N', word: 'Networks' },
  { letter: 'Z', word: 'Zero-cloud' },
  { letter: 'A', word: 'Automation' },
] as const;

/* ------------------------------------------------------------------ adresses */

export const PATH = {
  home: '/',
  services: '/services',
  work: '/work',
  approach: '/approach',
  about: '/about',
  pricing: '/pricing',
  contact: '/contact',
  legal: '/legal',
  terms: '/terms',
} as const;

/** Pages hors plan du site et hors index : la page de retour après paiement n'a rien à faire dans
 *  les résultats de recherche. */
export const PRIVATE_PATH = { thanks: '/thanks', order: '/order' } as const;

/* ------------------------------------------------------------------ services */

/** Les deux familles d'activité : le logiciel (sites, applications) et le matériel (cartes, firmware). */
export const DOMAIN = { software: 'software', hardware: 'hardware' } as const;
export type Domain = (typeof DOMAIN)[keyof typeof DOMAIN];
export const DOMAINS = [DOMAIN.software, DOMAIN.hardware] as const satisfies readonly Domain[];

export const DOMAIN_LABEL = {
  software: { en: 'Software', fr: 'Logiciel' },
  hardware: { en: 'Hardware', fr: 'Matériel' },
} as const satisfies Record<Domain, Text>;

/** Ce que chaque famille regroupe, en une phrase. */
export const DOMAIN_LEAD = {
  software: {
    en: 'Websites, online shops and web applications, built and run in production.',
    fr: 'Sites, boutiques en ligne et applications web, construits et exploités en production.',
  },
  hardware: {
    en: 'Circuit boards, radio and the firmware that runs on them.',
    fr: 'Cartes électroniques, radio et le firmware qui tourne dessus.',
  },
} as const satisfies Record<Domain, Text>;

export const SERVICE = { web: 'web-development', electronics: 'electronics-design', firmware: 'firmware-iot' } as const;
export type ServiceId = (typeof SERVICE)[keyof typeof SERVICE];

export const ICON = { web: 'web', board: 'board', chip: 'chip' } as const;
export type IconId = (typeof ICON)[keyof typeof ICON];

export interface Service {
  id: ServiceId;
  domain: Domain;
  icon: IconId;
  title: Text;
  short: Text;
  intro: Text;
  deliverables: readonly Text[];
  stack: readonly string[];
  seoTitle: Text;
}

export const SERVICES = [
  {
    id: SERVICE.web,
    domain: DOMAIN.software,
    icon: ICON.web,
    title: { en: 'Websites and online shops', fr: 'Sites web et boutiques' },
    short: {
      en: 'Business sites and shops that load fast, rank well and stay out of the cookie-banner business.',
      fr: 'Sites vitrines et boutiques rapides, bien référencés, sans bandeau de cookies.',
    },
    intro: {
      en: 'Your site is often the first thing a customer sees. I build it server-rendered so it is fast on any phone, readable by search engines, and free of third-party trackers whenever possible. Shops come wired to payment and accounting, so an order becomes an invoice without manual work.',
      fr: 'Votre site est souvent la première chose qu’un client voit. Je le construis en rendu serveur : rapide sur n’importe quel téléphone, lisible par les moteurs de recherche, et sans traceur tiers quand c’est possible. Les boutiques sont reliées au paiement et à la comptabilité : une commande devient une facture sans saisie.',
    },
    deliverables: [
      { en: 'Design, content structure and copy review', fr: 'Maquette, structure des contenus et relecture des textes' },
      { en: 'Technical SEO: structured data, sitemaps, multilingual pages', fr: 'SEO technique : données structurées, plan du site, pages multilingues' },
      { en: 'Online payment (Stripe) and accounting link (Dolibarr)', fr: 'Paiement en ligne (Stripe) et lien avec la comptabilité (Dolibarr)' },
      { en: 'Cookie-free analytics, so no consent banner', fr: 'Mesure d’audience sans cookie, donc sans bandeau de consentement' },
      { en: 'Hosting, updates and backups if you want them', fr: 'Hébergement, mises à jour et sauvegardes si vous le souhaitez' },
    ],
    stack: ['SvelteKit', 'Astro', 'WordPress', 'Stripe', 'Dolibarr', 'Matomo'],
    seoTitle: { en: 'Website and online shop development', fr: 'Création de sites web et de boutiques en ligne' },
  },
  {
    id: SERVICE.electronics,
    domain: DOMAIN.hardware,
    icon: ICON.board,
    title: { en: 'Electronics design', fr: 'Conception électronique' },
    short: {
      en: 'From requirements to assembled boards: schematic, layout, sub-GHz radio, manufacturing.',
      fr: 'Du cahier des charges à la carte assemblée : schéma, routage, radio sub-GHz, fabrication.',
    },
    intro: {
      en: 'I design circuit boards around the ESP32 family and sub-GHz radios, from the first schematic to boards assembled by the factory. You get the KiCad sources, the bill of materials and the manufacturing files, so you are never tied to me to build more.',
      fr: 'Je conçois des cartes autour de l’ESP32 et des radios sub-GHz, du premier schéma jusqu’aux cartes assemblées en usine. Vous recevez les sources KiCad, la nomenclature et les fichiers de fabrication : vous n’avez jamais besoin de moi pour en refaire.',
    },
    deliverables: [
      { en: 'Schematic and PCB layout in KiCad', fr: 'Schéma et routage sous KiCad' },
      { en: '433 and 868 MHz radio design, antenna path and matching', fr: 'Radio 433 et 868 MHz, chemin d’antenne et adaptation' },
      { en: 'Bill of materials sourced for assembly (JLCPCB, LCSC)', fr: 'Nomenclature sourcée pour l’assemblage (JLCPCB, LCSC)' },
      { en: 'Prototypes, bring-up and test firmware', fr: 'Prototypes, mise en route et firmware de test' },
      { en: 'Small batch production and enclosure', fr: 'Petite série et boîtier' },
    ],
    stack: ['KiCad', 'ESP32-S3', 'CC1101', 'JLCPCB', 'tinySA'],
    seoTitle: { en: 'ESP32 and sub-GHz radio circuit board design', fr: 'Conception de cartes ESP32 et radio sub-GHz' },
  },
  {
    id: SERVICE.firmware,
    domain: DOMAIN.hardware,
    icon: ICON.chip,
    title: { en: 'Firmware and IoT', fr: 'Firmware et objets connectés' },
    short: {
      en: 'ESP32 firmware, local Home Assistant integration and reverse engineering of existing devices.',
      fr: 'Firmware ESP32, intégration Home Assistant en local et rétro-ingénierie d’appareils existants.',
    },
    intro: {
      en: 'Many devices only talk to their own remote or their own cloud. I recover how they communicate, by radio or on their internal bus, and write firmware that controls them locally from Home Assistant over MQTT. No subscription, and it keeps working if a vendor shuts its servers down.',
      fr: 'Beaucoup d’appareils ne parlent qu’à leur télécommande ou à leur cloud. Je retrouve comment ils communiquent, par radio ou sur leur bus interne, et j’écris le firmware qui les pilote en local depuis Home Assistant, en MQTT. Sans abonnement, et ça continue de marcher si le fabricant ferme ses serveurs.',
    },
    deliverables: [
      { en: 'ESP32 firmware (ESP-IDF, Arduino) with over-the-air updates', fr: 'Firmware ESP32 (ESP-IDF, Arduino) avec mise à jour à distance' },
      { en: 'Radio protocol and device bus reverse engineering', fr: 'Rétro-ingénierie de protocoles radio et de bus d’appareils' },
      { en: 'Home Assistant integration over MQTT, auto-discovery', fr: 'Intégration Home Assistant en MQTT, découverte automatique' },
      { en: 'Embedded web interface for setup', fr: 'Interface web embarquée pour la configuration' },
      { en: 'Documentation and open source release if you wish', fr: 'Documentation et publication en open source si vous le souhaitez' },
    ],
    stack: ['ESP-IDF', 'C++', 'MQTT', 'Home Assistant', 'Node-RED', 'rtl_433'],
    seoTitle: { en: 'ESP32 firmware and Home Assistant integration', fr: 'Firmware ESP32 et intégration Home Assistant' },
  },
] as const satisfies readonly Service[];

/* ------------------------------------------------------------------ réalisations */

export const KIND = { board: 'board', firmware: 'firmware', website: 'website', software: 'software' } as const;
export type Kind = (typeof KIND)[keyof typeof KIND];

export const KIND_LABEL = {
  board: { en: 'Circuit board', fr: 'Carte électronique' },
  firmware: { en: 'Firmware', fr: 'Firmware' },
  website: { en: 'Website', fr: 'Site web' },
  software: { en: 'Software', fr: 'Logiciel' },
} as const satisfies Record<Kind, Text>;

/** La famille d'une réalisation se déduit de sa nature : une seule déclaration. */
export const KIND_DOMAIN = {
  board: DOMAIN.hardware,
  firmware: DOMAIN.hardware,
  website: DOMAIN.software,
  software: DOMAIN.software,
} as const satisfies Record<Kind, Domain>;


export interface Link { label: Text; href: string }

export interface Work {
  id: string;
  kind: Kind;
  title: string;
  services: readonly ServiceId[];
  featured: boolean;
  summary: Text;
  context: Text;
  done: readonly Text[];
  outcome: readonly Text[];
  stack: readonly string[];
  /** Une couverture au format 16:10 (1600 x 1000). */
  image: { src: string; alt: Text };
  links: readonly Link[];
}

const SEE_SITE = { en: 'Visit the site', fr: 'Voir le site' } as const satisfies Text;
const SEE_REPO = { en: 'Source code', fr: 'Code source' } as const satisfies Text;

export const WORK = [
  {
    id: 'isno-super',
    kind: KIND.board,
    title: 'ISNO Super',
    services: [SERVICE.electronics, SERVICE.firmware],
    featured: true,
    summary: {
      en: 'An open hardware radio board with an ESP32-S3 and two CC1101 transceivers on 433 and 868 MHz, designed, manufactured and sold.',
      fr: 'Une carte radio open hardware, ESP32-S3 et deux émetteurs-récepteurs CC1101 sur 433 et 868 MHz, conçue, fabriquée et vendue.',
    },
    context: {
      en: 'Home automation users needed a ready-made board to run open radio firmware, instead of wiring development modules together. It had to cover both European bands and fit a small enclosure.',
      fr: 'Les utilisateurs de domotique avaient besoin d’une carte prête à l’emploi pour faire tourner des firmwares radio ouverts, au lieu d’assembler des modules de développement. Elle devait couvrir les deux bandes européennes et tenir dans un petit boîtier.',
    },
    done: [
      { en: 'Schematic and layout in KiCad, with a diplexed antenna path for both bands', fr: 'Schéma et routage sous KiCad, avec un chemin d’antenne diplexé pour les deux bandes' },
      { en: 'Radio measurements on the bench to check output and harmonics', fr: 'Mesures radio au banc pour vérifier la puissance et les harmoniques' },
      { en: 'Factory assembly at JLCPCB and a 3D printed enclosure', fr: 'Assemblage en usine chez JLCPCB et boîtier imprimé en 3D' },
      { en: 'Online shop, payment and invoicing on isno.fr', fr: 'Boutique, paiement et facturation sur isno.fr' },
    ],
    outcome: [
      { en: 'Board on sale on isno.fr', fr: 'Carte en vente sur isno.fr' },
      { en: 'Hardware sources published under CERN-OHL-S', fr: 'Sources matérielles publiées sous licence CERN-OHL-S' },
    ],
    stack: ['KiCad', 'ESP32-S3', 'CC1101', 'JLCPCB'],
    image: { src: '/work/super.webp', alt: { en: 'The assembled ISNO Super board with its SMA antenna connector', fr: 'La carte ISNO Super assemblée, avec son connecteur d’antenne SMA' } },
    links: [
      { label: SEE_REPO, href: 'https://github.com/Isno-Open/OpenSuperRF' },
      { label: { en: 'Product page', fr: 'Page produit' }, href: 'https://www.isno.fr/projets/openprofalux' },
    ],
  },
  {
    id: 'openprofalux',
    kind: KIND.firmware,
    title: 'OpenProfalux',
    services: [SERVICE.firmware],
    featured: true,
    summary: {
      en: 'Open firmware that controls Profalux and Somfy RTS shutters and CAME gates from Home Assistant, locally, after reverse engineering the remotes’ radio protocol.',
      fr: 'Firmware libre qui pilote volets Profalux, Somfy RTS et portails CAME depuis Home Assistant, en local, grâce à la rétro-ingénierie de leur radio.',
    },
    context: {
      en: 'Profalux shutters could only be automated through the vendor’s own hub. Owners wanted them in Home Assistant, without a cloud account.',
      fr: 'Les volets Profalux ne s’automatisaient qu’avec la box du fabricant. Leurs propriétaires voulaient les piloter dans Home Assistant, sans compte en ligne.',
    },
    done: [
      { en: 'Captured and decoded the remotes’ rolling-code radio frames', fr: 'Capture et décodage des trames radio à code tournant des télécommandes' },
      { en: 'ESP32 firmware with pairing, calibration and position tracking', fr: 'Firmware ESP32 avec appairage, calibration et suivi de position' },
      { en: 'MQTT auto-discovery for Home Assistant and an embedded web interface', fr: 'Découverte MQTT pour Home Assistant et interface web embarquée' },
      { en: 'Somfy RTS and CAME support added on the same radio core', fr: 'Somfy RTS et CAME ajoutés sur le même cœur radio' },
    ],
    outcome: [
      { en: 'Used by a community of owners who contribute device reports', fr: 'Utilisé par une communauté de propriétaires qui remontent leurs appareils' },
      { en: 'Open source, MIT licence', fr: 'Open source, licence MIT' },
    ],
    stack: ['ESP32', 'CC1101', 'C++', 'MQTT', 'Home Assistant'],
    image: { src: '/work/openprofalux.webp', alt: { en: 'The OpenProfalux box on a bedroom windowsill at dusk', fr: 'Le boîtier OpenProfalux sur l’appui de fenêtre d’une chambre, à la tombée du jour' } },
    links: [{ label: SEE_REPO, href: 'https://github.com/Isno-Open/OpenProfalux' }],
  },
  {
    id: 'isno-fr',
    kind: KIND.website,
    title: 'isno.fr',
    services: [SERVICE.web],
    featured: true,
    summary: {
      en: 'A server-rendered site and shop where every payment flows into accounting automatically, with cookie-free analytics.',
      fr: 'Un site et une boutique en rendu serveur où chaque paiement arrive seul en comptabilité, avec une mesure d’audience sans cookie.',
    },
    context: {
      en: 'Selling hardware as a sole trader means invoices, VAT rules, shipping and stock. All of it had to run without a back office to babysit.',
      fr: 'Vendre du matériel en entreprise individuelle, c’est des factures, des règles de TVA, de l’expédition et du stock. Il fallait que tout tourne sans arrière-boutique à surveiller.',
    },
    done: [
      { en: 'Astro site with server rendering and multilingual articles', fr: 'Site Astro en rendu serveur, articles multilingues' },
      { en: 'Custom connector between Stripe, Dolibarr and the bank', fr: 'Connecteur sur mesure entre Stripe, Dolibarr et la banque' },
      { en: 'Passwordless customer area with magic links', fr: 'Espace client sans mot de passe, par lien de connexion' },
      { en: 'Server-side Matomo analytics, no consent banner needed', fr: 'Matomo côté serveur, sans bandeau de consentement' },
    ],
    outcome: [
      { en: 'Orders become invoices with no manual entry', fr: 'Les commandes deviennent des factures sans saisie' },
      { en: 'Test bench mirrors production for safe changes', fr: 'Un banc d’essai copie la production pour changer sans risque' },
    ],
    stack: ['Astro', 'Stripe', 'Dolibarr', 'Matomo', 'Docker'],
    image: { src: '/work/isno.webp', alt: { en: 'isno.fr on desktop and phone', fr: 'isno.fr sur ordinateur et sur téléphone' } },
    links: [{ label: SEE_SITE, href: 'https://www.isno.fr/' }],
  },
  {
    id: 'coreprose',
    kind: KIND.software,
    title: 'CoreProse',
    services: [SERVICE.web],
    featured: false,
    summary: {
      en: 'A service that spots rising topics and writes articles in which every claim cites its source, checkable in one click.',
      fr: 'Un service qui repère les sujets qui montent et rédige des articles dont chaque affirmation cite sa source, vérifiable en un clic.',
    },
    context: {
      en: 'AI writing tools produce fluent text with no way to check it. The idea was the opposite: no sentence without a source the reader can open.',
      fr: 'Les outils de rédaction par IA produisent un texte fluide qu’on ne peut pas vérifier. L’idée était l’inverse : aucune phrase sans une source que le lecteur peut ouvrir.',
    },
    done: [
      { en: 'Trend detection pipeline and source retrieval', fr: 'Détection des tendances et recherche des sources' },
      { en: 'Writing engine that links each claim to its source', fr: 'Moteur de rédaction qui relie chaque affirmation à sa source' },
      { en: 'Web application with plans and payment', fr: 'Application web avec offres et paiement' },
    ],
    outcome: [{ en: 'Live service with a public free trial', fr: 'Service en ligne avec un essai gratuit public' }],
    stack: ['Nuxt', 'LLM', 'Qdrant', 'Stripe'],
    image: { src: '/work/coreprose.webp', alt: { en: 'CoreProse on desktop and phone', fr: 'CoreProse sur ordinateur et sur téléphone' } },
    links: [{ label: SEE_SITE, href: 'https://coreprose.com/' }],
  },
  {
    id: 'ambulances-gabie',
    kind: KIND.website,
    title: 'Ambulances Gabie',
    services: [SERVICE.web],
    featured: false,
    summary: {
      en: 'The redesign of an ambulance company’s website: a custom block theme, no third-party services, local SEO.',
      fr: 'La refonte du site d’une entreprise d’ambulances : thème à blocs sur mesure, aucun service tiers, référencement local.',
    },
    context: {
      en: 'The old site relied on a heavy page builder and several plugins that slowed it down and loaded third-party content.',
      fr: 'L’ancien site reposait sur un constructeur de pages lourd et plusieurs extensions qui le ralentissaient et chargeaient du contenu tiers.',
    },
    done: [
      { en: 'Custom WordPress block theme, page builder removed', fr: 'Thème WordPress à blocs sur mesure, constructeur de pages retiré' },
      { en: 'Dedicated pages per service and per area served', fr: 'Pages dédiées par service et par zone desservie' },
      { en: 'LocalBusiness structured data and a static access map', fr: 'Données structurées LocalBusiness et plan d’accès statique' },
    ],
    outcome: [{ en: 'No third-party host and no cookie, so no consent banner', fr: 'Aucun hôte tiers ni cookie, donc pas de bandeau de consentement' }],
    stack: ['WordPress', 'Gutenberg', 'Yoast'],
    image: { src: '/work/gabie.webp', alt: { en: 'Ambulances Gabie on desktop and phone', fr: 'Ambulances Gabie sur ordinateur et sur téléphone' } },
    links: [{ label: SEE_SITE, href: 'https://www.ambulances-gabie.fr/' }],
  },
  {
    id: 'ccservice',
    kind: KIND.website,
    title: 'CCService',
    services: [SERVICE.web],
    featured: false,
    summary: {
      en: 'An online shop for Dometic and Truma motorhome spare parts, with search by brand and appliance.',
      fr: 'Une boutique de pièces détachées Dometic et Truma pour camping-cars, avec recherche par marque et par appareil.',
    },
    context: {
      en: 'Customers rarely know a part number. They know the appliance in their motorhome, so the shop had to start from there.',
      fr: 'Les clients connaissent rarement une référence de pièce. Ils connaissent l’appareil de leur camping-car : la boutique devait partir de là.',
    },
    done: [
      { en: 'Full redesign of the shop and its catalogue navigation', fr: 'Refonte complète de la boutique et de la navigation du catalogue' },
      { en: 'Search by brand, then by appliance', fr: 'Recherche par marque, puis par appareil' },
      { en: 'Hardening and monitoring of the hosting', fr: 'Sécurisation et surveillance de l’hébergement' },
    ],
    outcome: [{ en: 'Shop online with a catalogue browsable by appliance', fr: 'Boutique en ligne, catalogue consultable par appareil' }],
    stack: ['WordPress', 'WooCommerce'],
    image: { src: '/work/ccservice.webp', alt: { en: 'CCService on desktop and phone', fr: 'CCService sur ordinateur et sur téléphone' } },
    links: [{ label: SEE_SITE, href: 'https://www.ccservice.fr/' }],
  },
  {
    id: 'openxtraflame',
    kind: KIND.firmware,
    title: 'OpenXtraflame',
    services: [SERVICE.firmware],
    featured: false,
    summary: {
      en: 'ESP32 firmware for Extraflame and Micronova pellet stoves: a local MQTT bridge to Home Assistant, built on registers decoded one by one.',
      fr: 'Firmware ESP32 pour poêles à granulés Extraflame et Micronova : un pont MQTT local vers Home Assistant, à partir de registres décodés un par un.',
    },
    context: {
      en: 'These stoves are controlled through a vendor cloud app. The goal was local control, without the cloud.',
      fr: 'Ces poêles se pilotent par l’application en ligne du fabricant. Le but était un pilotage local, sans le cloud.',
    },
    done: [
      { en: 'Bus captures and register map across stove families', fr: 'Captures du bus et carte des registres sur plusieurs familles de poêles' },
      { en: 'Firmware for the stove’s own Wi-Fi module', fr: 'Firmware pour le module Wi-Fi d’origine du poêle' },
      { en: 'Home Assistant entities over MQTT', fr: 'Entités Home Assistant en MQTT' },
    ],
    outcome: [{ en: 'Open source, documented register map', fr: 'Open source, carte des registres documentée' }],
    stack: ['ESP32', 'Micronova', 'MQTT', 'Home Assistant'],
    image: { src: '/work/xtraflame.webp', alt: { en: 'The Wi-Fi module board of an Extraflame stove', fr: 'La carte du module Wi-Fi d’un poêle Extraflame' } },
    links: [{ label: SEE_REPO, href: 'https://github.com/Isno-Open/OpenXtraflame' }],
  },
  {
    id: 'victron-battery',
    kind: KIND.software,
    title: 'Victron battery control',
    services: [SERVICE.firmware],
    featured: false,
    summary: {
      en: 'Control of a Victron home battery with Node-RED: charging by the day’s prices, selling the surplus, decisions shown in Home Assistant.',
      fr: 'Pilotage d’une batterie domestique Victron par Node-RED : charge selon les tarifs du jour, revente du surplus, décisions affichées dans Home Assistant.',
    },
    context: {
      en: 'A home battery only pays off if it charges and discharges at the right hours, which change every day with electricity prices.',
      fr: 'Une batterie domestique n’est rentable que si elle charge et décharge aux bonnes heures, qui changent chaque jour avec les prix de l’électricité.',
    },
    done: [
      { en: 'Node-RED flows running on the Victron GX', fr: 'Flux Node-RED sur le GX Victron' },
      { en: 'Dynamic ESS driven by daily tariffs', fr: 'Dynamic ESS piloté par les tarifs du jour' },
      { en: 'Decisions and overrides exposed in Home Assistant', fr: 'Décisions et reprises en main exposées dans Home Assistant' },
    ],
    outcome: [{ en: 'Published as an open repository with a full write-up', fr: 'Publié en dépôt ouvert, avec un article complet' }],
    stack: ['Node-RED', 'Victron GX', 'Home Assistant'],
    image: { src: '/work/victron.webp', alt: { en: 'The write-up describing the battery control', fr: 'L’article qui décrit le pilotage de la batterie' } },
    links: [
      { label: { en: 'Write-up', fr: 'L’article' }, href: 'https://www.isno.fr/projets/batterie-victron-node-red-home-assistant-3erl' },
      { label: SEE_REPO, href: 'https://github.com/Isno-Open/victron-dess-3erl' },
    ],
  },
] as const satisfies readonly Work[];

/* ------------------------------------------------------------------ méthode et principes */

export const PRINCIPLES = [
  {
    title: { en: 'End to end', fr: 'De bout en bout' },
    body: {
      en: 'Board, firmware, server and website from one person. No hand-off where things get lost.',
      fr: 'Carte, firmware, serveur et site par une seule personne. Pas de passage de relais où les choses se perdent.',
    },
  },
  {
    title: { en: 'You own everything', fr: 'Tout vous appartient' },
    body: {
      en: 'Sources, design files and accounts are yours from day one. Open licences when you want them.',
      fr: 'Sources, fichiers de conception et comptes sont à vous dès le premier jour. Licences libres si vous le souhaitez.',
    },
  },
  {
    title: { en: 'Local first', fr: 'Local d’abord' },
    body: {
      en: 'Devices keep working without a cloud or a subscription. Sites load without third-party trackers.',
      fr: 'Les appareils marchent sans cloud ni abonnement. Les sites se chargent sans traceur tiers.',
    },
  },
  {
    title: { en: 'Measured, not claimed', fr: 'Mesuré, pas affirmé' },
    body: {
      en: 'Radio checked on the bench, pages checked in real browsers. Every project here can be verified online.',
      fr: 'La radio vérifiée au banc, les pages dans de vrais navigateurs. Chaque réalisation ici se vérifie en ligne.',
    },
  },
] as const satisfies readonly { title: Text; body: Text }[];

export const STEPS = [
  {
    title: { en: 'Discovery', fr: 'Cadrage' },
    body: {
      en: 'A first call to understand the need, then a written scope and estimate. Free and without commitment.',
      fr: 'Un premier échange pour comprendre le besoin, puis un périmètre et un devis écrits. Gratuit et sans engagement.',
    },
  },
  {
    title: { en: 'Design', fr: 'Conception' },
    body: {
      en: 'Mockups, schematics or architecture, validated with you before anything is built.',
      fr: 'Maquettes, schémas ou architecture, validés avec vous avant de construire.',
    },
  },
  {
    title: { en: 'Build', fr: 'Réalisation' },
    body: {
      en: 'Short iterations you can see and test, on a preview site or on real hardware.',
      fr: 'Des itérations courtes que vous voyez et testez, sur un site de préversion ou sur le vrai matériel.',
    },
  },
  {
    title: { en: 'Run', fr: 'Exploitation' },
    body: {
      en: 'Launch, hosting and maintenance if you want them, or a clean handover of every source.',
      fr: 'Mise en ligne, hébergement et maintenance si vous le souhaitez, ou une remise propre de toutes les sources.',
    },
  },
] as const satisfies readonly { title: Text; body: Text }[];

/* ------------------------------------------------------------------ à propos */

export const ABOUT = {
  title: { en: 'About', fr: 'À propos' },
  lead: {
    en: 'Winnza is the studio of Olivier Delafosse, an independent engineer working near Paris.',
    fr: 'Winnza est le studio d’Olivier Delafosse, ingénieur indépendant en région parisienne.',
  },
  body: [
    {
      en: 'I work across the whole chain that a connected product needs: the circuit board, the firmware that runs on it, the server it talks to, and the website that explains and sells it. Most teams split these between several providers. Doing them together means the board is designed with the firmware in mind, and the shop knows what the board can do.',
      fr: 'Je travaille sur toute la chaîne dont un produit connecté a besoin : la carte, le firmware qui tourne dessus, le serveur auquel il parle, et le site qui l’explique et le vend. La plupart des équipes répartissent ces métiers entre plusieurs prestataires. Les faire ensemble, c’est une carte pensée pour son firmware, et une boutique qui sait ce que la carte sait faire.',
    },
    {
      en: 'Much of my work is public. The ISNO Super board, its firmware and several integrations are open source, so you can read the code and the schematics before you ever contact me.',
      fr: 'Une grande partie de mon travail est publique. La carte ISNO Super, son firmware et plusieurs intégrations sont open source : vous pouvez lire le code et les schémas avant même de me contacter.',
    },
  ],
  name: {
    en: 'The name is an acronym of what the studio does.',
    fr: 'Le nom est l’acronyme de ce que fait le studio.',
  },
} as const;

/* ------------------------------------------------------------------ tarifs */

export const PROJECT_TYPE = { web: 'web', electronics: 'electronics', firmware: 'firmware', other: 'other' } as const;
export type ProjectType = (typeof PROJECT_TYPE)[keyof typeof PROJECT_TYPE];

export const PROJECT_TYPE_LABEL = {
  web: { en: 'Website or shop', fr: 'Site web ou boutique' },
  electronics: { en: 'Circuit board', fr: 'Carte électronique' },
  firmware: { en: 'Firmware or home automation', fr: 'Firmware ou domotique' },
  other: { en: 'Something else', fr: 'Autre chose' },
} as const satisfies Record<ProjectType, Text>;


/**
 * Prix fixés le 2026-12-10 (décision déléguée par Olivier), au regard du marché relevé le même jour :
 * site vitrine freelance de 800 à 3 000 €, médiane 3 500 € toutes offres ; audit SEO de 500 € (petit
 * site) à 3 500 € ; maintenance de 30 à 60 € par mois, médiane 49 € ; consultants à 500 € par jour.
 * Placés légèrement sous le marché, à la demande d'Olivier. Montants nets : franchise en base de TVA.
 */
export const OFFER = {
  audit: 'seo-audit',
  care: 'site-care',
  site: 'showcase-site',
  device: 'device-study',
  board: 'board-study',
} as const;
export type OfferId = (typeof OFFER)[keyof typeof OFFER];

/** La forme d'une question posée avant le paiement : ligne courte, texte libre, ou choix dans une liste. */
export const QUESTION_KIND = { line: 'line', text: 'text', choice: 'choice' } as const;
export type QuestionKind = (typeof QUESTION_KIND)[keyof typeof QUESTION_KIND];

/** Une question posée sur winnza.eu avant le paiement Stripe. `id` est le nom du champ du formulaire. */
export interface Question {
  id: string;
  label: Text;
  kind: QuestionKind;
  optional?: boolean;
  hint?: Text;
  /** Pour un choix : les réponses possibles (`value` part dans le courriel, `label` s'affiche). */
  options?: readonly { value: string; label: Text }[];
}

/** L'origine des liens de paiement Stripe : la seule adresse extérieure vers laquelle le site redirige. */
export const CHECKOUT_ORIGIN = 'https://buy.stripe.com';

/** Comment se règle un forfait. */
export const BILLING = { once: 'once', monthly: 'monthly', deposit: 'deposit' } as const;
export type Billing = (typeof BILLING)[keyof typeof BILLING];

export interface Offer {
  id: OfferId;
  domain: Domain;
  projectType: ProjectType;
  title: Text;
  price: number;
  billing: Billing;
  lead: Text;
  includes: readonly Text[];
  delay: Text;
  note?: Text;
  /** Lien de paiement Stripe (compte ISNO, même entreprise), un par langue. Absent : le forfait se
   *  demande par le formulaire (un site vitrine se chiffre après un échange). */
  checkout?: Text;
  /** Ce qui suit le paiement, dit sur la page merci. */
  next?: Text;
  /** Les questions posées avant le paiement (en plus de CLIENT_QUESTIONS). */
  questions?: readonly Question[];
  /** Les documents utiles à joindre à la commande, dits pour ce forfait. */
  documents?: Text;
}

export const OFFERS = [
  {
    id: OFFER.audit,
    domain: DOMAIN.software,
    projectType: PROJECT_TYPE.web,
    title: { en: 'SEO and performance audit', fr: 'Audit SEO et performance' },
    price: 490,
    billing: BILLING.once,
    lead: {
      en: 'Your existing site, measured: what holds it back on Google and on phones, and how to fix it, in order of impact.',
      fr: 'Votre site actuel, mesuré : ce qui le freine sur Google et sur téléphone, et comment le corriger, par ordre d’effet.',
    },
    includes: [
      { en: 'Lighthouse on mobile and desktop, key pages', fr: 'Lighthouse sur mobile et ordinateur, pages clés' },
      { en: 'Titles, descriptions, headings, structured data', fr: 'Titres, descriptions, intertitres, données structurées' },
      { en: 'Indexing checked in Search Console', fr: 'Indexation vérifiée dans la Search Console' },
      { en: 'Prioritised list of fixes and a 30-minute call', fr: 'Liste des corrections par priorité et 30 minutes d’échange' },
    ],
    delay: { en: 'Report within 5 working days, up to 50 pages', fr: 'Rapport sous 5 jours ouvrés, jusqu’à 50 pages' },
    checkout: { en: 'https://buy.stripe.com/fZu6oHcia4MA7749zs8Zq0f', fr: 'https://buy.stripe.com/5kQ28r2HAdj63UScLE8Zq0e' },
    next: {
      en: 'I will write within two working days to ask for the site address and, if you have one, Search Console access.',
      fr: 'Je vous écris sous deux jours ouvrés pour l’adresse du site et, si vous l’avez, un accès à la Search Console.',
    },
    questions: [
      { id: 'site', label: { en: 'Website address', fr: 'Adresse du site' }, kind: QUESTION_KIND.line },
      {
        id: 'goal', label: { en: 'Main goal', fr: 'Objectif principal' }, kind: QUESTION_KIND.choice,
        options: [
          { value: 'found', label: { en: 'Be found more easily', fr: 'Être mieux trouvé' } },
          { value: 'leads', label: { en: 'More enquiries or sales', fr: 'Plus de demandes ou de ventes' } },
          { value: 'broken', label: { en: 'Slow site or errors', fr: 'Site lent ou en erreur' } },
          { value: 'other', label: { en: 'Something else', fr: 'Autre chose' } },
        ],
      },
      { id: 'concern', label: { en: 'What worries you most', fr: 'Ce qui vous inquiète le plus' }, kind: QUESTION_KIND.text, optional: true },
    ],
    documents: { en: 'Previous audit reports, Search Console exports, error screenshots.', fr: 'Rapports d’audit précédents, exports de la Search Console, captures d’erreurs.' },
  },
  {
    id: OFFER.care,
    domain: DOMAIN.software,
    projectType: PROJECT_TYPE.web,
    title: { en: 'Hosting and care', fr: 'Hébergement et suivi' },
    price: 39,
    billing: BILLING.monthly,
    lead: {
      en: 'Your site hosted in the European Union, kept up to date and watched, with small changes included.',
      fr: 'Votre site hébergé dans l’Union européenne, tenu à jour et surveillé, avec les petites retouches comprises.',
    },
    includes: [
      { en: 'Hosting, HTTPS certificate, daily backups', fr: 'Hébergement, certificat HTTPS, sauvegarde quotidienne' },
      { en: 'Updates and uptime monitoring', fr: 'Mises à jour et surveillance de disponibilité' },
      { en: '30 minutes of changes each month', fr: '30 minutes de modifications chaque mois' },
    ],
    delay: { en: '12-month minimum, then cancel any month', fr: 'Engagement 12 mois, puis résiliable chaque mois' },
    checkout: { en: 'https://buy.stripe.com/00wfZh6XQ1Aocro7rk8Zq0l', fr: 'https://buy.stripe.com/4gM00jgyq1Ao3US5jc8Zq0k' },
    next: {
      en: 'I will write within two working days to arrange putting your site online or moving it over.',
      fr: 'Je vous écris sous deux jours ouvrés pour organiser la mise en ligne ou le transfert de votre site.',
    },
    questions: [
      {
        id: 'platform', label: { en: 'Your site today', fr: 'Votre site aujourd’hui' }, kind: QUESTION_KIND.choice,
        options: [
          { value: 'wordpress', label: { en: 'WordPress', fr: 'WordPress' } },
          { value: 'cms', label: { en: 'Another CMS', fr: 'Un autre CMS' } },
          { value: 'static', label: { en: 'A site without a CMS', fr: 'Un site sans CMS' } },
          { value: 'none', label: { en: 'No site yet', fr: 'Pas encore de site' } },
        ],
      },
      { id: 'site', label: { en: 'Current website address', fr: 'Adresse du site actuel' }, kind: QUESTION_KIND.line, optional: true },
    ],
    documents: { en: 'An archive of the current site if you have one, or the list of pages. Never a password here.', fr: 'Une archive du site actuel si vous l’avez, ou la liste des pages. Jamais de mot de passe ici.' },
  },
  {
    id: OFFER.site,
    domain: DOMAIN.software,
    projectType: PROJECT_TYPE.web,
    title: { en: 'Business website', fr: 'Site vitrine' },
    price: 1990,
    billing: BILLING.deposit,
    lead: {
      en: 'Up to five pages, fast on any phone, found on Google, without a cookie banner.',
      fr: 'Jusqu’à cinq pages, rapide sur tous les téléphones, trouvé sur Google, sans bandeau de cookies.',
    },
    includes: [
      { en: 'Design, structure and copy review', fr: 'Maquette, structure et relecture des textes' },
      { en: 'Technical SEO and cookie-free analytics', fr: 'SEO technique et mesure d’audience sans cookie' },
      { en: 'Contact form and launch', fr: 'Formulaire de contact et mise en ligne' },
      { en: 'Sources handed over, you own everything', fr: 'Sources remises, tout vous appartient' },
    ],
    delay: { en: '3 to 4 weeks', fr: '3 à 4 semaines' },
    note: { en: 'Each extra language: €390', fr: 'Langue supplémentaire : 390 €' },
  },
  {
    id: OFFER.device,
    domain: DOMAIN.hardware,
    projectType: PROJECT_TYPE.firmware,
    title: { en: 'Home Assistant feasibility study', fr: 'Étude « appareil dans Home Assistant »' },
    price: 350,
    billing: BILLING.once,
    lead: {
      en: 'A device that only obeys its remote or its cloud: I capture what it exchanges and tell you whether local control is possible.',
      fr: 'Un appareil qui n’obéit qu’à sa télécommande ou à son cloud : je capture ce qu’il échange et je vous dis si un pilotage local est possible.',
    },
    includes: [
      { en: 'Radio capture or bus analysis of one device', fr: 'Capture radio ou analyse du bus d’un appareil' },
      { en: 'Clear verdict: feasible or not, and why', fr: 'Un verdict net : faisable ou non, et pourquoi' },
      { en: 'Method and cost of the next step', fr: 'Méthode et coût de la suite' },
    ],
    delay: { en: 'About 2 weeks after receiving the remote', fr: 'Environ 2 semaines après réception de la télécommande' },
    note: { en: 'Deducted from the build if you order it', fr: 'Déduite de la réalisation si vous la commandez' },
    checkout: { en: 'https://buy.stripe.com/28E9ATdme3Iw9fccLE8Zq0h', fr: 'https://buy.stripe.com/cNiaEX1Dw1AoezwcLE8Zq0g' },
    next: {
      en: 'I will write within two working days with the address to send the remote or the device to.',
      fr: 'Je vous écris sous deux jours ouvrés avec l’adresse où envoyer la télécommande ou l’appareil.',
    },
    questions: [
      { id: 'device', label: { en: 'Device make and model', fr: 'Marque et modèle de l’appareil' }, kind: QUESTION_KIND.line },
      {
        id: 'frequency', label: { en: 'Frequency written on the label', fr: 'Fréquence écrite sur l’étiquette' }, kind: QUESTION_KIND.line, optional: true,
        hint: { en: 'For example 433 MHz or 868 MHz, if you can see it', fr: 'Par exemple 433 MHz ou 868 MHz, si vous la voyez' },
      },
      {
        id: 'goal', label: { en: 'What to control, and from what?', fr: 'Que voulez-vous piloter, et depuis quoi ?' }, kind: QUESTION_KIND.text,
        hint: { en: 'Home Assistant, a phone app, a schedule...', fr: 'Home Assistant, une application, une programmation...' },
      },
    ],
    documents: { en: 'Photos of the remote, its label, the manual or the inside of the case.', fr: 'Photos de la télécommande, de son étiquette, de la notice ou de l’intérieur du boîtier.' },
  },
  {
    id: OFFER.board,
    domain: DOMAIN.hardware,
    projectType: PROJECT_TYPE.electronics,
    title: { en: 'Circuit board feasibility study', fr: 'Étude de faisabilité carte électronique' },
    price: 790,
    billing: BILLING.once,
    lead: {
      en: 'Before designing anything: what the board must do, with which parts, at what cost, and where the risks are.',
      fr: 'Avant de dessiner quoi que ce soit : ce que la carte doit faire, avec quels composants, à quel coût, et où sont les risques.',
    },
    includes: [
      { en: 'Written requirements and block diagram', fr: 'Cahier des charges écrit et schéma de principe' },
      { en: 'Component choice and priced bill of materials', fr: 'Choix des composants et nomenclature chiffrée' },
      { en: 'Radio, power and compliance risks', fr: 'Risques radio, alimentation et conformité' },
    ],
    delay: { en: 'About 2 weeks', fr: 'Environ 2 semaines' },
    note: { en: 'Deducted from the design if you order it', fr: 'Déduite de la conception si vous la commandez' },
    checkout: { en: 'https://buy.stripe.com/aFacN52HA4MAgHE5jc8Zq0j', fr: 'https://buy.stripe.com/4gMbJ1eqi2Es6305jc8Zq0i' },
    next: {
      en: 'I will write within two working days to set up a first conversation about what you need.',
      fr: 'Je vous écris sous deux jours ouvrés pour un premier échange sur votre besoin.',
    },
    questions: [
      { id: 'need', label: { en: 'Your need', fr: 'Votre besoin' }, kind: QUESTION_KIND.text, hint: { en: 'A few sentences are enough', fr: 'Quelques phrases suffisent' } },
      {
        id: 'quantity', label: { en: 'Target quantity', fr: 'Quantité visée' }, kind: QUESTION_KIND.choice,
        options: [
          { value: '1-10', label: { en: '1 to 10', fr: '1 à 10' } },
          { value: '10-100', label: { en: '10 to 100', fr: '10 à 100' } },
          { value: '100+', label: { en: 'More than 100', fr: 'Plus de 100' } },
        ],
      },
      {
        id: 'deadline', label: { en: 'Deadline', fr: 'Échéance' }, kind: QUESTION_KIND.choice,
        options: [
          { value: '<3m', label: { en: 'Less than 3 months', fr: 'Moins de 3 mois' } },
          { value: '3-6m', label: { en: '3 to 6 months', fr: '3 à 6 mois' } },
          { value: 'later', label: { en: 'Later', fr: 'Plus tard' } },
          { value: 'none', label: { en: 'No fixed date', fr: 'Pas de date' } },
        ],
      },
    ],
    documents: { en: 'Requirements, technical file, schematics, drawings, photos of a prototype, KiCad files as an archive.', fr: 'Cahier des charges, dossier technique, schémas, plans, photos d’un prototype, fichiers KiCad en archive.' },
  },
] as const satisfies readonly Offer[];

/** Le reste se chiffre sur devis, à la journée. */
export const DAY_RATE = 450;

export const PRICING = {
  title: { en: 'Pricing', fr: 'Tarifs' },
  seoTitle: { en: 'Pricing: websites, audits and electronics studies', fr: 'Tarifs : sites web, audits et études électroniques' },
  lead: {
    en: 'Fixed prices for well-defined work. Everything else is quoted after a free 30-minute call.',
    fr: 'Des prix fixes pour les travaux bien définis. Le reste se chiffre après un premier échange gratuit de 30 minutes.',
  },
  per: { once: { en: '', fr: '' }, monthly: { en: '/ month', fr: '/ mois' }, deposit: { en: '', fr: '' } },
  paid: {
    once: { en: 'Paid when ordered', fr: 'Réglé à la commande' },
    monthly: { en: 'First year paid when ordered, then monthly', fr: 'Première année réglée à la commande, puis au mois' },
    deposit: { en: '30% deposit, balance on delivery', fr: 'Acompte de 30 %, solde à la livraison' },
  },
  order: { en: 'Order', fr: 'Commander' },
  request: { en: 'Request this offer', fr: 'Demander ce forfait' },
  ask: { en: 'Ask a question first', fr: 'Poser une question avant' },
  secure: { en: 'Secure card payment with Stripe.', fr: 'Paiement par carte sécurisé par Stripe.' },
  terms: { en: 'Terms of service', fr: 'Conditions de prestations' },
  customTitle: { en: 'Everything else, on quote', fr: 'Le reste, sur devis' },
  custom: {
    en: 'Full board design, custom firmware, online shops, integrations: quoted per project, on the basis of a day rate.',
    fr: 'Conception complète d’une carte, firmware sur mesure, boutiques en ligne, intégrations : chiffrés au projet, sur la base d’un tarif journalier.',
  },
  dayRate: { en: 'Day rate', fr: 'Tarif journalier' },
  vat: { en: 'Net prices, VAT not applicable (French franchise scheme, art. 293 B CGI).', fr: 'Prix nets, TVA non applicable, art. 293 B du CGI.' },
  offerPrefix: { en: 'Offer:', fr: 'Forfait :' },
} as const;

const LOCALE_TAG = { fr: 'fr-FR', en: 'en-GB' } as const satisfies Record<Lang, string>;

/** Un montant en euros, à la française ou à l'anglaise. */
export const euros = (lang: Lang, n: number): string =>
  new Intl.NumberFormat(LOCALE_TAG[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

/* ------------------------------------------------------------------ contact */


export const CONTACT = {
  title: { en: 'Start a project', fr: 'Démarrer un projet' },
  lead: {
    en: 'Tell me what you want to build, for whom and by when. I reply within two working days with questions or a first estimate.',
    fr: 'Dites-moi ce que vous voulez construire, pour qui et pour quand. Je réponds sous deux jours ouvrés, avec des questions ou une première estimation.',
  },
  name: { en: 'Your name', fr: 'Votre nom' },
  email: { en: 'Email', fr: 'E-mail' },
  company: { en: 'Company (optional)', fr: 'Entreprise (facultatif)' },
  type: { en: 'Project type', fr: 'Type de projet' },
  message: { en: 'Your project', fr: 'Votre projet' },
  send: { en: 'Send', fr: 'Envoyer' },
  sent: { en: 'Thank you, your message has been sent. I will reply shortly.', fr: 'Merci, votre message est bien parti. Je vous réponds rapidement.' },
  failed: {
    en: 'The message could not be sent. Please email me directly.',
    fr: 'Le message n’a pas pu partir. Écrivez-moi directement par e-mail.',
  },
  invalid: { en: 'Please fill in your name, a valid email and your project.', fr: 'Indiquez votre nom, une adresse e-mail valide et votre projet.' },
  direct: { en: 'Or write directly to', fr: 'Ou écrivez directement à' },
} as const;

/* ------------------------------------------------------------------ interface */

export const UI = {
  nav: {
    services: { en: 'Services', fr: 'Services' },
    work: { en: 'Work', fr: 'Réalisations' },
    approach: { en: 'Approach', fr: 'Méthode' },
    about: { en: 'About', fr: 'À propos' },
    pricing: { en: 'Pricing', fr: 'Tarifs' },
    contact: { en: 'Contact', fr: 'Contact' },
  },
  cta: { en: 'Start a project', fr: 'Démarrer un projet' },
  seeWork: { en: 'See the work', fr: 'Voir les réalisations' },
  heroKicker: { en: 'Independent engineering studio', fr: 'Studio d’ingénierie indépendant' },
  heroTitle: {
    en: 'From the circuit board to the website that sells it.',
    fr: 'De la carte électronique au site qui la vend.',
  },
  servicesTitle: { en: 'What I do', fr: 'Ce que je fais' },
  servicesLead: {
    en: 'Two families of work: software (websites, online shops, web apps) and hardware (circuit boards, sub-GHz radio, ESP32 firmware).',
    fr: 'Deux familles de prestations : le logiciel (sites, boutiques, applications web) et le matériel (cartes électroniques, radio sub-GHz, firmware ESP32).',
  },
  learnMore: { en: 'Learn more', fr: 'En savoir plus' },
  featuredTitle: { en: 'Selected work', fr: 'Réalisations' },
  featuredLead: {
    en: 'Projects in production, for clients and my own. Each one can be checked online.',
    fr: 'Des projets en production, pour des clients et pour moi. Chacun se vérifie en ligne.',
  },
  allWork: { en: 'All projects', fr: 'Toutes les réalisations' },
  domainWork: {
    software: { en: 'Software projects', fr: 'Projets logiciels' },
    hardware: { en: 'Hardware projects', fr: 'Projets matériels' },
  },
  readCase: { en: 'Read the case study', fr: 'Lire l’étude de cas' },
  principlesTitle: { en: 'How I work', fr: 'Comment je travaille' },
  stepsTitle: { en: 'From first call to launch', fr: 'Du premier échange à la mise en ligne' },
  /** Les titres de page pour les moteurs de recherche, plus parlants que l'entrée du menu. */
  seoTitles: {
    services: { en: 'Software and hardware services', fr: 'Prestations logiciel et matériel' },
    approach: { en: 'How I run a project, step by step', fr: 'Méthode : comment se déroule un projet' },
    about: { en: 'Olivier Delafosse, independent engineer', fr: 'Olivier Delafosse, ingénieur indépendant' },
  },
  approachLead: {
    en: 'How a project runs, from scoping to production: fixed steps, sources handed over, decisions backed by measurements.',
    fr: 'Comment se déroule un projet, du cadrage à l’exploitation : des étapes fixes, les sources remises, des choix appuyés sur des mesures.',
  },
  stackTitle: { en: 'Tools I work with', fr: 'Les outils que j’utilise' },
  ctaBandTitle: { en: 'Have a project in mind?', fr: 'Un projet en tête ?' },
  ctaBandBody: {
    en: 'A short description is enough to start. The first exchange and the estimate are free.',
    fr: 'Une courte description suffit pour commencer. Le premier échange et le devis sont gratuits.',
  },
  context: { en: 'Context', fr: 'Contexte' },
  done: { en: 'What I did', fr: 'Ce que j’ai fait' },
  outcome: { en: 'Result', fr: 'Résultat' },
  stack: { en: 'Stack', fr: 'Technologies' },
  deliverables: { en: 'What you get', fr: 'Ce que vous obtenez' },
  related: { en: 'Related work', fr: 'Réalisations liées' },
  otherServices: { en: 'Other services', fr: 'Autres services' },
  legal: { en: 'Legal notice', fr: 'Mentions légales' },
  rights: { en: 'All rights reserved.', fr: 'Tous droits réservés.' },
  menu: { en: 'Menu', fr: 'Menu' },
  links: { en: 'Links', fr: 'Liens' },
  breadcrumb: { en: 'Breadcrumb', fr: 'Fil d’Ariane' },
  home: { en: 'Home', fr: 'Accueil' },
  notFound: { en: 'This page does not exist.', fr: 'Cette page n’existe pas.' },
  backHome: { en: 'Back to the home page', fr: 'Retour à l’accueil' },
} as const;

export const LEGAL = {
  title: { en: 'Legal notice', fr: 'Mentions légales' },
  lines: [
    {
      en: `Publisher: Olivier Delafosse, sole trader (entrepreneur individuel), SIREN 538 125 550, RCS Meaux, ${SITE.address}, France. Contact: ${SITE.email}.`,
      fr: `Éditeur : Olivier Delafosse, entrepreneur individuel, SIREN 538 125 550, RCS Meaux, ${SITE.address}. Contact : ${SITE.email}.`,
    },
    { en: 'Publication director: Olivier Delafosse.', fr: 'Directeur de la publication : Olivier Delafosse.' },
    { en: 'Hosting: OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.', fr: 'Hébergement : OVH SAS, 2 rue Kellermann, 59100 Roubaix.' },
    {
      en: 'Privacy: this site sets no tracking cookie and loads no third-party service. Messages sent through the contact form are only used to reply to you.',
      fr: 'Données personnelles : ce site ne dépose aucun cookie de suivi et ne charge aucun service tiers. Les messages du formulaire de contact servent uniquement à vous répondre.',
    },
    {
      en: 'Payments: online orders are paid on a Stripe page; card details are handled by Stripe and never reach this site.',
      fr: 'Paiements : les commandes en ligne se règlent sur une page Stripe ; les données de carte sont traitées par Stripe et ne passent jamais par ce site.',
    },
  ],
} as const;

/* ------------------------------------------------------------------ après paiement */

export const THANKS = {
  title: { en: 'Thank you, your order is confirmed', fr: 'Merci, votre commande est confirmée' },
  invoice: {
    en: 'Your invoice is on its way by email, in a few minutes.',
    fr: 'Votre facture arrive par e-mail dans quelques minutes.',
  },
  fallback: {
    en: 'I will write within two working days to get started.',
    fr: 'Je vous écris sous deux jours ouvrés pour démarrer.',
  },
  back: { en: 'Back to home', fr: 'Retour à l’accueil' },
} as const;

/* ------------------------------------------------------------------ commande */

/** Particulier ou professionnel : décide du droit de rétractation (CGV, article 5). */
export const CLIENT_KIND = { consumer: 'consumer', business: 'business' } as const;
export type ClientKind = (typeof CLIENT_KIND)[keyof typeof CLIENT_KIND];

/** Les questions posées pour TOUS les forfaits, avant celles du forfait. */
export const CLIENT_QUESTIONS: readonly Question[] = [
  { id: 'name', label: { en: 'Your name', fr: 'Votre nom' }, kind: QUESTION_KIND.line },
  { id: 'email', label: { en: 'Email', fr: 'E-mail' }, kind: QUESTION_KIND.line, hint: { en: 'The invoice and my reply go there', fr: 'La facture et ma réponse y arrivent' } },
  {
    id: 'client', label: { en: 'You are', fr: 'Vous êtes' }, kind: QUESTION_KIND.choice,
    options: [
      { value: CLIENT_KIND.consumer, label: { en: 'An individual', fr: 'Un particulier' } },
      { value: CLIENT_KIND.business, label: { en: 'A business', fr: 'Un professionnel' } },
    ],
  },
  { id: 'company', label: { en: 'Company', fr: 'Entreprise' }, kind: QUESTION_KIND.line, optional: true },
];

/** Toutes les questions d'un forfait, communes d'abord. */
/** La question libre, posée à la fin de chaque commande : ce que les questions n'ont pas prévu. */
export const FREE_QUESTION: Question = {
  id: 'more', label: { en: 'Anything else I should know?', fr: 'Autre chose à préciser ?' }, kind: QUESTION_KIND.text, optional: true,
  hint: { en: 'Context, constraints, useful links...', fr: 'Contexte, contraintes, liens utiles...' },
};

export const questionsOf = (offer: Offer): readonly Question[] => [...CLIENT_QUESTIONS, ...(offer.questions ?? []), FREE_QUESTION];

export const ORDER = {
  title: { en: 'Order', fr: 'Commander' },
  lead: {
    en: 'A few questions so I can start straight away.',
    fr: 'Quelques questions pour démarrer tout de suite.',
  },
  submit: { en: 'Continue to payment', fr: 'Continuer vers le paiement' },
  optional: { en: '(optional)', fr: '(facultatif)' },
  choose: { en: 'Choose', fr: 'Choisir' },
  invalid: { en: 'Please answer the required questions, with a valid email.', fr: 'Répondez aux questions obligatoires, avec une adresse e-mail valide.' },
  failed: {
    en: 'Your answers could not be sent. Please try again in a moment, or email me.',
    fr: 'Vos réponses n’ont pas pu partir. Réessayez dans un instant, ou écrivez-moi.',
  },
  documents: { en: 'Documents', fr: 'Documents' },
  /** Les limites, écrites depuis les règles du connecteur : au plus `n` fichiers, `each` Mo chacun, `total` Mo en tout. */
  limits: {
    en: (n: number, each: number, total: number) => `Up to ${n} files, ${each} MB each, ${total} MB in total. PDF, images, office documents, zip archives.`,
    fr: (n: number, each: number, total: number) => `Jusqu’à ${n} fichiers, ${each} Mo chacun, ${total} Mo en tout. PDF, images, documents bureautiques, archives zip.`,
  },
  filesRefused: {
    en: 'A document was refused: too many files, too heavy, or a file type I do not accept.',
    fr: 'Un document a été refusé : trop de fichiers, trop lourds, ou un type de fichier que je n’accepte pas.',
  },
  filesInfected: {
    en: 'The antivirus refused one of your documents. Check it, then send the order again.',
    fr: 'L’antivirus a refusé l’un de vos documents. Vérifiez-le, puis renvoyez la commande.',
  },
  scanUnavailable: {
    en: 'Documents cannot be checked by the antivirus right now. Please try again in a moment, or order without them.',
    fr: 'Les documents ne peuvent pas être vérifiés par l’antivirus pour l’instant. Réessayez dans un instant, ou commandez sans.',
  },
  scanned: {
    en: 'Every document is checked by an antivirus on arrival.',
    fr: 'Chaque document est vérifié par un antivirus à son arrivée.',
  },
  filesAgain: {
    en: 'Your browser does not keep attached files: please add them again.',
    fr: 'Votre navigateur ne garde pas les fichiers joints : ajoutez-les à nouveau.',
  },
} as const;

/* ------------------------------------------------------------------ conditions de prestations */

/** Conditions générales de prestations, relues et validées par Olivier le 2026-12-10. */
export const TERMS: { title: Text; lead: Text; sections: readonly { title: Text; body: readonly Text[] }[] } = {
  title: { en: 'Terms of service', fr: 'Conditions de prestations' },
  lead: {
    en: 'Terms for the work sold on this site, version of 10 December 2026.',
    fr: 'Conditions des prestations vendues sur ce site, version du 10 décembre 2026.',
  },
  sections: [
    {
      title: { en: 'Provider', fr: 'Prestataire' },
      body: [{
        en: `Olivier Delafosse, sole trader (entrepreneur individuel, micro-enterprise), trading as Winnza and ISNO, SIREN 538 125 550, RCS Meaux, ${SITE.address}, France. Contact: ${SITE.email}. VAT not applicable, article 293 B of the French tax code.`,
        fr: `Olivier Delafosse, entrepreneur individuel (micro-entreprise), exerçant sous les noms Winnza et ISNO, SIREN 538 125 550, RCS de Meaux, ${SITE.address}. Contact : ${SITE.email}. TVA non applicable, article 293 B du CGI.`,
      }],
    },
    {
      title: { en: 'Scope', fr: 'Objet' },
      body: [{
        en: 'These terms apply to the work sold on www.winnza.eu: the fixed-price offers of the Pricing page and work quoted on request. An accepted quote prevails over them where it differs.',
        fr: 'Les présentes conditions s’appliquent aux prestations vendues sur www.winnza.eu : les forfaits de la page Tarifs et les prestations chiffrées sur devis. Un devis accepté prime sur elles s’il en diffère.',
      }],
    },
    {
      title: { en: 'Ordering and payment', fr: 'Commande et paiement' },
      body: [
        { en: 'Audit and feasibility studies: paid in full when ordered, online (Stripe).', fr: 'Audit et études de faisabilité : payés en totalité à la commande, en ligne (Stripe).' },
        {
          en: 'Hosting and care: the first year (12 months) is paid when ordered. At its end, the contract renews tacitly from month to month, at the monthly price shown, and can be cancelled at any time, effective at the end of the current month. A consumer client is told by email, no earlier than three months and no later than one month before the end of the first year, that they may choose not to renew (article L215-1 of the French consumer code).',
          fr: 'Hébergement et suivi : la première année (12 mois) est payée à la commande. À son terme, le contrat est reconduit tacitement de mois en mois, au prix mensuel affiché, et résiliable à tout moment avec effet à la fin du mois en cours. Le client particulier est prévenu par courriel, au plus tôt trois mois et au plus tard un mois avant la fin de la première année, de sa faculté de ne pas reconduire le contrat (article L215-1 du Code de la consommation).',
        },
        { en: 'Showcase site and quoted work: 30% deposit when ordered, balance on delivery.', fr: 'Site vitrine et prestations sur devis : acompte de 30 % à la commande, solde à la livraison.' },
        { en: 'An invoice is sent by email after each payment.', fr: 'Une facture est envoyée par courriel après chaque paiement.' },
      ],
    },
    {
      title: { en: 'Delivery of the work', fr: 'Exécution' },
      body: [
        {
          en: 'Work starts once what it needs has been received: access to the site for an audit, the remote or device for a study, the content for a site. The lead times shown on the Pricing page run from that receipt; they are indicative.',
          fr: 'Le travail commence à réception de ce qu’il demande : accès au site pour un audit, télécommande ou appareil pour une étude, contenus pour un site. Les délais annoncés sur la page Tarifs courent à partir de cette réception ; ils sont indicatifs.',
        },
        {
          en: 'A feasibility study delivers a reasoned technical opinion. It may conclude that the project is not feasible, or not at a reasonable cost: the study is still due, since that answer is what it provides. Its price is deducted from the build if the client orders it afterwards.',
          fr: 'Une étude de faisabilité rend un avis technique argumenté. Sa conclusion peut être que le projet n’est pas faisable, ou pas à un coût raisonnable : l’étude reste due, puisque c’est cette réponse qu’elle apporte. Son prix est déduit de la réalisation si le client la commande ensuite.',
        },
        {
          en: 'Equipment lent for a study is returned at the end of the study. Shipping, both ways, is paid by the client: the return cost is given to them before it is sent.',
          fr: 'Le matériel confié pour une étude est rendu à la fin de l’étude. Son transport, à l’aller comme au retour, est à la charge du client : le coût du retour lui est indiqué avant l’envoi.',
        },
      ],
    },
    {
      title: { en: 'Right of withdrawal (consumers)', fr: 'Droit de rétractation (clients particuliers)' },
      body: [
        {
          en: 'A consumer client has 14 days from the order to withdraw, without giving a reason (articles L221-18 and following of the French consumer code), by writing to olivier@isno.fr.',
          fr: 'Un client particulier dispose de 14 jours à compter de la commande pour se rétracter, sans motif (articles L221-18 et suivants du Code de la consommation), en écrivant à olivier@isno.fr.',
        },
        {
          en: 'If they ask for the work to start before the end of that period, which they do by ticking the box provided at payment: if they withdraw while the work is under way, they pay for the part already done (article L221-25); once the work is fully done, they can no longer withdraw (article L221-28, 1°).',
          fr: 'S’il demande que la prestation commence avant la fin de ce délai, ce qu’il fait en cochant la case prévue au paiement : s’il se rétracte en cours de prestation, il paie la part déjà réalisée (article L221-25) ; une fois la prestation entièrement réalisée, il ne peut plus se rétracter (article L221-28, 1°).',
        },
        { en: 'Refunds are made within 14 days, by the same means of payment.', fr: 'Le remboursement intervient sous 14 jours, par le même moyen de paiement.' },
      ],
    },
    {
      title: { en: 'Ownership', fr: 'Propriété' },
      body: [{
        en: 'Once the work is paid in full, the deliverables (reports, sources, manufacturing files) belong to the client. Open source software used remains under its own licence.',
        fr: 'Une fois la prestation payée en totalité, les livrables (rapports, sources, fichiers de fabrication) appartiennent au client. Les logiciels libres utilisés restent sous leur propre licence.',
      }],
    },
    {
      title: { en: 'Liability', fr: 'Responsabilité' },
      body: [{
        en: 'The provider is bound by an obligation of means. Their liability is limited to the amount paid for the work concerned, except in case of gross negligence or wilful misconduct.',
        fr: 'Le prestataire est tenu d’une obligation de moyens. Sa responsabilité est limitée au montant payé pour la prestation en cause, sauf faute lourde ou dolosive.',
      }],
    },
    {
      title: { en: 'Personal data', fr: 'Données personnelles' },
      body: [{
        en: 'The data provided is used to carry out and invoice the work. Payment is handled by Stripe. The client may access, correct or delete their data by writing to olivier@isno.fr.',
        fr: 'Les données transmises servent à exécuter la prestation et à la facturer. Le paiement est traité par Stripe. Le client peut accéder à ses données, les rectifier ou les faire supprimer en écrivant à olivier@isno.fr.',
      }],
    },
    {
      title: { en: 'Governing law', fr: 'Droit applicable' },
      body: [{
        en: 'These terms are governed by French law. In case of dispute, and after an attempt at an amicable solution, the French courts have jurisdiction.',
        fr: 'Les présentes conditions sont soumises au droit français. En cas de litige, et après tentative de résolution amiable, les tribunaux français sont compétents.',
      }],
    },
  ],
};

/** Les services d'une famille, dans l'ordre déclaré. */
export const servicesOf = (domain: Domain) => SERVICES.filter((s) => s.domain === domain);
/** Les réalisations d'une famille, dans l'ordre déclaré. */
export const workOf = (domain: Domain, list: readonly Work[] = WORK) => list.filter((w) => KIND_DOMAIN[w.kind] === domain);
