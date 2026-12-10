<script lang="ts">
  import { SITE, TERMS } from '#lib/content.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={TERMS.title[lang]} description={TERMS.lead[lang]} />
<PageHead {lang} title={TERMS.title[lang]} lead={TERMS.lead[lang]} />
<section class="wrap section terms">
  {#each TERMS.sections as s (s.title.en)}
    <h2>{s.title[lang]}</h2>
    {#each s.body as p (p.en)}<p>{p[lang]}</p>{/each}
  {/each}
  <p><a href="mailto:{SITE.email}">{SITE.email}</a></p>
</section>

<style>
  .terms { display: grid; gap: 1rem; max-width: 70ch; }
  .terms h2 { font-size: 1.25rem; margin-top: 1rem; }
  .terms p { color: var(--muted); }
</style>
