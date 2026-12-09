<script lang="ts">
  import { LEGAL, SITE } from '#lib/content.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={LEGAL.title[lang]} description={LEGAL.lines[0][lang]} />
<PageHead {lang} title={LEGAL.title[lang]} />
<section class="wrap section legal">
  {#each LEGAL.lines as l (l.en)}<p>{l[lang]}</p>{/each}
  <p><a href="mailto:{SITE.email}">{SITE.email}</a></p>
</section>

<style>
  .legal { display: grid; gap: 1rem; max-width: 70ch; }
  .legal p { color: var(--muted); }
</style>
