<script lang="ts">
  import { DOMAIN_LABEL, DOMAIN_LEAD, DOMAINS, PATH, UI, workOf } from '#lib/content.ts';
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
{#each DOMAINS as d (d)}
  <section class="wrap section family" id={d}>
    <div class="section-head">
      <p class="eyebrow">{DOMAIN_LABEL[d][lang]}</p>
      <h2>{UI.domainWork[d][lang]}</h2>
      <p>{DOMAIN_LEAD[d][lang]}</p>
    </div>
    <div class="grid">
      {#each workOf(d) as w (w.id)}<WorkCard {lang} work={w} />{/each}
    </div>
  </section>
{/each}
<CtaBand {lang} />

<style>
  .family { scroll-margin-top: 5rem; }
  .family + .family { border-top: 1px solid var(--line); }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem; }
  @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
</style>
