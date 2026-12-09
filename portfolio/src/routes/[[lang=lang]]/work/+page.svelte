<script lang="ts">
  import { PATH, UI, WORK } from '#lib/content.ts';
  import { breadcrumbs } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import WorkCard from '#lib/components/WorkCard.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={UI.featuredTitle[lang]} description={UI.featuredLead[lang]}
  jsonld={[breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.work[lang], path: PATH.work }])]} />
<PageHead {lang} title={UI.featuredTitle[lang]} lead={UI.featuredLead[lang]} />
<section class="wrap section grid">
  {#each WORK as w (w.id)}<WorkCard {lang} work={w} />{/each}
</section>
<CtaBand {lang} />

<style>
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem; }
  @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
</style>
