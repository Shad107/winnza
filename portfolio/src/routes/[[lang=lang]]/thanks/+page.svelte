<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { OFFERS, PATH, THANKS } from '#lib/content.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
  const offer = $derived(OFFERS.find((o) => o.id === data.offer));
  const next = $derived(offer && 'next' in offer ? offer.next[lang] : THANKS.fallback[lang]);
</script>

<Seo {lang} title={THANKS.title[lang]} description={THANKS.invoice[lang]} noindex />
<PageHead {lang} title={THANKS.title[lang]} lead={offer?.title[lang]} />
<section class="wrap section thanks">
  <p>{THANKS.invoice[lang]}</p>
  <p>{next}</p>
  <a class="btn btn-ghost" href={href(lang, PATH.home)}>{THANKS.back[lang]}</a>
</section>

<style>
  .thanks { display: grid; gap: 1rem; max-width: 60ch; justify-items: start; }
  .thanks p { font-size: 1.1rem; }
</style>
