<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { ABOUT, ACRONYM, PATH, SITE, UI } from '#lib/content.ts';
  import { breadcrumbs, organization } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={UI.seoTitles.about[lang]} description={ABOUT.lead[lang]}
  jsonld={[organization(lang), breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: ABOUT.title[lang], path: PATH.about }])]} />
<PageHead {lang} title={ABOUT.title[lang]} lead={ABOUT.lead[lang]} />

<section class="wrap section body">
  <div class="text">
    {#each ABOUT.body as p (p.en)}<p>{p[lang]}</p>{/each}
    <p><a class="btn btn-primary" href={href(lang, PATH.contact)}>{UI.cta[lang]}</a></p>
  </div>
  <aside>
    <p class="eyebrow">{ABOUT.name[lang]}</p>
    <ul>{#each ACRONYM as a, i (i)}<li><b>{a.letter}</b><span>{a.word}</span></li>{/each}</ul>
    <p class="where">{SITE.owner} · {SITE.area[lang]}</p>
  </aside>
</section>
<CtaBand {lang} />

<style>
  .body { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 4rem; align-items: start; }
  .text { display: grid; gap: 1.4rem; font-size: 1.12rem; }
  .text p { color: var(--muted); max-width: 64ch; }
  aside { padding: 2rem; border-radius: 14px; background: var(--ink); color: var(--on-ink); display: grid; gap: 1.25rem; }
  aside .eyebrow { color: #a3abff; }
  ul { list-style: none; display: grid; gap: 0.6rem; }
  li { display: flex; align-items: baseline; gap: 1rem; }
  b { font: 700 1.8rem/1 var(--display); color: var(--accent); width: 2rem; }
  span { font: 500 1.05rem/1 var(--mono); }
  .where { color: var(--on-ink-muted); font-size: 0.95rem; }
  @media (max-width: 860px) { .body { grid-template-columns: 1fr; } }
</style>
