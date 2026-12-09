<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { FIT, KIND_LABEL, PATH, SERVICES, UI } from '#lib/content.ts';
  import { breadcrumbs, workLd } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import Icon from '#lib/components/Icon.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
  const w = $derived(data.work);
  const path = $derived(`${PATH.work}/${w.id}`);
  const services = $derived(SERVICES.filter((s) => (w.services as readonly string[]).includes(s.id)));
</script>

<Seo {lang} title={w.title} description={w.summary[lang]} image={w.image.src}
  jsonld={[workLd(lang, w), breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.work[lang], path: PATH.work }, { name: w.title, path }])]} />
<PageHead {lang} eyebrow={KIND_LABEL[w.kind][lang]} title={w.title} lead={w.summary[lang]} trail={[{ label: UI.nav.work[lang], path: PATH.work }]} />

<section class="wrap cover">
  <img src={w.image.src} alt={w.image.alt[lang]} width="1280" height="800" class:top={w.image.fit === FIT.top} />
</section>

<section class="wrap section body">
  <div class="text">
    <h2>{UI.context[lang]}</h2>
    <p>{w.context[lang]}</p>
    <h2>{UI.done[lang]}</h2>
    <ul class="checks">{#each w.done as d (d.en)}<li><Icon name="check" size={20} /> {d[lang]}</li>{/each}</ul>
    <h2>{UI.outcome[lang]}</h2>
    <ul class="checks">{#each w.outcome as d (d.en)}<li><Icon name="check" size={20} /> {d[lang]}</li>{/each}</ul>
  </div>
  <aside>
    <h2>{UI.stack[lang]}</h2>
    <ul class="tags">{#each w.stack as t (t)}<li>{t}</li>{/each}</ul>
    <h2>{UI.links[lang]}</h2>
    <ul class="links">{#each w.links as l (l.href)}<li><a href={l.href}>{l.label[lang]} <Icon name="external" size={16} /></a></li>{/each}</ul>
    <h2>{UI.nav.services[lang]}</h2>
    <ul class="links">{#each services as s (s.id)}<li><a href={href(lang, `${PATH.services}/${s.id}`)}>{s.title[lang]}</a></li>{/each}</ul>
  </aside>
</section>

<section class="wrap nextw">
  <a href={href(lang, `${PATH.work}/${data.next.id}`)}>
    <span class="eyebrow">{UI.nav.work[lang]}</span>
    <strong>{data.next.title}</strong>
    <Icon name="arrow" />
  </a>
</section>
<CtaBand {lang} />

<style>
  .cover { margin-top: -2.5rem; position: relative; z-index: 1; }
  .cover img { width: 100%; max-height: 34rem; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 14px; border: 1px solid var(--line); box-shadow: var(--shadow); }
  .cover img.top { object-position: top; }
  .body { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 4rem; }
  .text { display: grid; gap: 1.1rem; align-content: start; }
  .text h2 { font-size: 1.4rem; margin-top: 1.25rem; }
  .text h2:first-child { margin-top: 0; }
  .text p { font-size: 1.1rem; color: var(--muted); }
  .checks { list-style: none; display: grid; gap: 0.8rem; }
  .checks li { display: flex; gap: 0.75rem; align-items: start; }
  .checks :global(svg) { color: var(--brand); flex: none; margin-top: 0.2rem; }
  aside { display: grid; gap: 1rem; align-content: start; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); position: sticky; top: 6rem; }
  aside h2 { font: 600 0.78rem/1 var(--mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
  .links { list-style: none; display: grid; gap: 0.5rem; }
  .links a { color: var(--brand); font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem; }
  .nextw { padding-bottom: 3rem; }
  .nextw a { display: flex; align-items: center; gap: 1.25rem; padding: 1.75rem 2rem; border: 1px solid var(--line); border-radius: var(--radius); text-decoration: none; background: var(--surface); }
  .nextw a:hover { border-color: var(--brand); }
  .nextw strong { font: 700 1.4rem/1.2 var(--display); flex: 1; }
  .nextw :global(svg) { color: var(--brand); }
  @media (max-width: 960px) { .body { grid-template-columns: 1fr; } aside { position: static; } }
</style>
