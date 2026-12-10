<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { DOMAIN_LABEL, DOMAIN_LEAD, DOMAINS, PATH, SERVICES, UI, servicesOf } from '#lib/content.ts';
  import { breadcrumbs, serviceLd } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import Icon from '#lib/components/Icon.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
</script>

<Seo {lang} title={UI.seoTitles.services[lang]} description={UI.servicesLead[lang]}
  jsonld={[breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.services[lang], path: PATH.services }]), ...SERVICES.map((s) => serviceLd(lang, s))]} />
<PageHead {lang} title={UI.servicesTitle[lang]} lead={UI.servicesLead[lang]} />

{#each DOMAINS as d (d)}
  <section class="wrap section family" id={d}>
    <div class="section-head">
      <p class="eyebrow">{DOMAIN_LABEL[d][lang]}</p>
      <p class="lead">{DOMAIN_LEAD[d][lang]}</p>
    </div>
    <div class="list">
      {#each servicesOf(d) as s (s.id)}
        <article>
          <span class="icon"><Icon name={s.icon} size={30} /></span>
          <div>
            <h2><a href={href(lang, `${PATH.services}/${s.id}`)}>{s.title[lang]}</a></h2>
            <p>{s.intro[lang]}</p>
            <ul class="tags">{#each s.stack as t (t)}<li>{t}</li>{/each}</ul>
          </div>
          <a class="go" href={href(lang, `${PATH.services}/${s.id}`)} aria-label={s.title[lang]}><Icon name="arrow" /></a>
        </article>
      {/each}
    </div>
    <p class="more"><a href={href(lang, `${PATH.work}#${d}`)}>{UI.domainWork[d][lang]} <Icon name="arrow" size={18} /></a></p>
  </section>
{/each}
<CtaBand {lang} />

<style>
  .family { scroll-margin-top: 5rem; }
  .family + .family { border-top: 1px solid var(--line); }
  .section-head { margin-bottom: 2rem; }
  .lead { color: var(--muted); font-size: 1.2rem; }
  .list { display: grid; gap: 1.25rem; }
  article { display: grid; grid-template-columns: auto 1fr auto; gap: 1.75rem; align-items: start; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
  article > div { display: grid; gap: 0.9rem; }
  .icon { display: inline-grid; place-items: center; width: 3.5rem; height: 3.5rem; border-radius: 12px; background: var(--brand-soft); color: var(--brand); }
  h2 { font-size: 1.6rem; }
  h2 a { text-decoration: none; }
  article p { color: var(--muted); max-width: 70ch; }
  .go { display: inline-grid; place-items: center; width: 3rem; height: 3rem; border-radius: 50%; border: 1px solid var(--line); color: var(--brand); }
  .go:hover { background: var(--brand); color: #fff; border-color: var(--brand); }
  .more { margin-top: 1.75rem; }
  .more a { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--brand); font-weight: 700; text-decoration: none; }
  @media (max-width: 700px) { article { grid-template-columns: 1fr; } .go { display: none; } }
</style>
