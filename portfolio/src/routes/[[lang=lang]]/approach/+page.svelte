<script lang="ts">
  import { PATH, PRINCIPLES, STEPS, UI } from '#lib/content.ts';
  import { breadcrumbs } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={UI.nav.approach[lang]} description={STEPS.map((s) => s.title[lang]).join(', ')}
  jsonld={[breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.approach[lang], path: PATH.approach }])]} />
<PageHead {lang} title={UI.principlesTitle[lang]} lead={UI.stepsTitle[lang]} />

<section class="wrap section">
  <ol class="steps">
    {#each STEPS as s, i (s.title.en)}
      <li><span class="n">{String(i + 1).padStart(2, '0')}</span><div><h2>{s.title[lang]}</h2><p>{s.body[lang]}</p></div></li>
    {/each}
  </ol>
</section>
<section class="alt">
  <div class="wrap section principles">
    {#each PRINCIPLES as p (p.title.en)}<article><h2>{p.title[lang]}</h2><p>{p.body[lang]}</p></article>{/each}
  </div>
</section>
<CtaBand {lang} />

<style>
  .steps { list-style: none; padding: 0; margin: 0; display: grid; gap: 0; }
  .steps li { display: grid; grid-template-columns: 5rem 1fr; gap: 1.5rem; padding-block: 2rem; border-bottom: 1px solid var(--line); }
  .n { font: 600 2rem/1 var(--display); color: var(--accent); }
  h2 { font-size: 1.4rem; margin-bottom: 0.5rem; }
  p { color: var(--muted); max-width: 62ch; font-size: 1.08rem; }
  .alt { background: var(--surface); border-block: 1px solid var(--line); }
  .principles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.5rem; }
  .principles h2 { padding-top: 1rem; border-top: 2px solid var(--brand); }
  @media (max-width: 700px) { .principles { grid-template-columns: 1fr; } .steps li { grid-template-columns: 3.5rem 1fr; } }
</style>
