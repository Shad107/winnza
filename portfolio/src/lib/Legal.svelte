<script lang="ts">
  import { LEGAL_PATH, type Lang, otherLang } from './i18n.ts';
  import { LEGAL, SITE } from './content.ts';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  let { lang }: { lang: Lang } = $props();
</script>

<svelte:head>
  <title>{LEGAL.title[lang]} · {SITE.name}</title>
</svelte:head>

<Header {lang} alternate={LEGAL_PATH[otherLang(lang)]} />
<main class="wrap legal">
  <h1>{LEGAL.title[lang]}</h1>
  <p>{LEGAL.publisher[lang]}</p>
  <p><a href="mailto:{SITE.email}">{SITE.email}</a></p>
  <p>{LEGAL.host[lang]}</p>
  <p>{LEGAL.privacy[lang]}</p>
</main>
<Footer {lang} />

<style>
  .legal { padding-block: 2rem 4rem; display: grid; gap: 1rem; max-width: 65ch; margin-inline: auto; }
  h1 { font-size: 2.2rem; font-stretch: 112%; margin-bottom: 0.5rem; }
</style>
