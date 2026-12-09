<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { PATH, SERVICES, UI } from '#lib/content.ts';
  import { breadcrumbs, serviceLd } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import Icon from '#lib/components/Icon.svelte';
  import WorkCard from '#lib/components/WorkCard.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
  const s = $derived(data.service);
  const path = $derived(`${PATH.services}/${s.id}`);
</script>

<Seo {lang} title={s.seoTitle[lang]} description={s.short[lang]}
  jsonld={[serviceLd(lang, s), breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.services[lang], path: PATH.services }, { name: s.title[lang], path }])]} />
<PageHead {lang} eyebrow={UI.nav.services[lang]} title={s.title[lang]} lead={s.short[lang]} trail={[{ label: UI.nav.services[lang], path: PATH.services }]} />

<section class="wrap section body">
  <div class="text">
    <p class="intro">{s.intro[lang]}</p>
    <h2>{UI.deliverables[lang]}</h2>
    <ul class="checks">{#each s.deliverables as d (d.en)}<li><Icon name="check" size={20} /> {d[lang]}</li>{/each}</ul>
  </div>
  <aside>
    <h2>{UI.stack[lang]}</h2>
    <ul class="tags">{#each s.stack as t (t)}<li>{t}</li>{/each}</ul>
    <a class="btn btn-primary" href={href(lang, PATH.contact)}>{UI.cta[lang]}</a>
    <h2>{UI.otherServices[lang]}</h2>
    <ul class="others">{#each SERVICES.filter((o) => o.id !== s.id) as o (o.id)}<li><a href={href(lang, `${PATH.services}/${o.id}`)}>{o.title[lang]}</a></li>{/each}</ul>
  </aside>
</section>

{#if data.related.length}
  <section class="alt">
    <div class="wrap section">
      <div class="section-head"><h2>{UI.related[lang]}</h2></div>
      <div class="work">{#each data.related as w (w.id)}<WorkCard {lang} work={w} />{/each}</div>
    </div>
  </section>
{/if}
<CtaBand {lang} />

<style>
  .body { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 4rem; }
  .text { display: grid; gap: 1.5rem; align-content: start; }
  .intro { font-size: 1.2rem; }
  h2 { font-size: 1.35rem; }
  .checks { list-style: none; display: grid; gap: 0.9rem; }
  .checks li { display: flex; gap: 0.75rem; align-items: start; }
  .checks :global(svg) { color: var(--brand); flex: none; margin-top: 0.2rem; }
  aside { display: grid; gap: 1.1rem; align-content: start; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); position: sticky; top: 6rem; }
  aside .btn { justify-content: center; margin-block: 0.5rem 1rem; }
  .others { list-style: none; display: grid; gap: 0.5rem; }
  .others a { color: var(--brand); font-weight: 600; }
  .alt { background: var(--surface); border-block: 1px solid var(--line); }
  .work { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
  @media (max-width: 960px) { .body, .work { grid-template-columns: 1fr; } aside { position: static; } }
</style>
