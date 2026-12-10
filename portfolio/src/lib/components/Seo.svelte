<script lang="ts">
  /**
   * Toutes les balises de référencement d'une page : titre, description, adresse canonique, versions
   * linguistiques (hreflang), Open Graph, Twitter, et données structurées JSON-LD.
   */
  import { page } from '$app/state';
  import { DEFAULT_LANG, href, type Lang, LANGS, LOCALE, otherLang, stripLang } from '../i18n.ts';
  import { OG_IMAGE, SITE } from '../content.ts';
  // noindex : une page de service (retour de paiement) qui n'a rien à faire dans les résultats
  let { lang, title, description, image, jsonld = [], noindex = false }: {
    lang: Lang; title: string; description: string; image?: string; jsonld?: readonly object[]; noindex?: boolean;
  } = $props();
  const path = $derived(stripLang(page.url.pathname));
  // image de partage par défaut dans la langue de la page
  const img = $derived(image ?? OG_IMAGE[lang]);
  const canonical = $derived(`${SITE.url}${href(lang, path)}`);
  const fullTitle = $derived(title === SITE.name ? `${SITE.name} · ${SITE.tagline[lang]}` : `${title} · ${SITE.name}`);
  // le JSON-LD part dans un <script> : « < » échappé pour qu'aucun texte ne ferme la balise
  const ld = $derived(jsonld.map((o) => JSON.stringify(o).replaceAll('<', '\\u003c')));
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  {#if noindex}<meta name="robots" content="noindex" />{/if}
  <link rel="canonical" href={canonical} />
  {#each LANGS as l (l)}<link rel="alternate" hreflang={l} href="{SITE.url}{href(l, path)}" />{/each}
  <link rel="alternate" hreflang="x-default" href="{SITE.url}{href(DEFAULT_LANG, path)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content="{SITE.url}{img}" />
  <meta property="og:locale" content={LOCALE[lang]} />
  <meta property="og:locale:alternate" content={LOCALE[otherLang(lang)]} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#0b1026" />
  {#each ld as json, i (i)}
    {@html `<script type="application/ld+json">${json}</script>`}
  {/each}
</svelte:head>
