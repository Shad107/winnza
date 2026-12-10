<script lang="ts">
  import { href, type Lang } from '../i18n.ts';
  import { PATH, PRICING, SERVICES, SITE, UI, WORK } from '../content.ts';
  import Logo from './Logo.svelte';
  let { lang }: { lang: Lang } = $props();
  const year = new Date().getFullYear();
</script>

<footer class="foot">
  <div class="wrap grid">
    <div class="brand">
      <Logo />
      <p>{SITE.tagline[lang]}</p>
      <p class="mail"><a href="mailto:{SITE.email}">{SITE.email}</a></p>
    </div>
    <div>
      <h2>{UI.nav.services[lang]}</h2>
      <ul>{#each SERVICES as s (s.id)}<li><a href={href(lang, `${PATH.services}/${s.id}`)}>{s.title[lang]}</a></li>{/each}</ul>
    </div>
    <div>
      <h2>{UI.nav.work[lang]}</h2>
      <ul>{#each WORK.slice(0, 5) as w (w.id)}<li><a href={href(lang, `${PATH.work}/${w.id}`)}>{w.title}</a></li>{/each}</ul>
    </div>
    <div>
      <h2>Winnza</h2>
      <ul>
        <li><a href={href(lang, PATH.approach)}>{UI.nav.approach[lang]}</a></li>
        <li><a href={href(lang, PATH.pricing)}>{UI.nav.pricing[lang]}</a></li>
        <li><a href={href(lang, PATH.about)}>{UI.nav.about[lang]}</a></li>
        <li><a href={href(lang, PATH.contact)}>{UI.nav.contact[lang]}</a></li>
        <li><a href={SITE.github} rel="me">GitHub</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap legal">
    <span>© {year} {SITE.owner}. {UI.rights[lang]}</span>
    <a href={href(lang, PATH.legal)}>{UI.legal[lang]}</a>
    <a href={href(lang, PATH.terms)}>{PRICING.terms[lang]}</a>
  </div>
</footer>

<style>
  .foot { background: var(--ink); color: var(--on-ink-muted); padding-top: 4rem; }
  .grid { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 2.5rem; padding-bottom: 3rem; }
  .brand { color: var(--on-ink); display: grid; gap: 1rem; align-content: start; }
  .brand p { color: var(--on-ink-muted); max-width: 30ch; }
  .mail a { color: var(--on-ink); }
  h2 { font: 600 0.78rem/1 var(--mono); letter-spacing: 0.12em; text-transform: uppercase; color: var(--on-ink); margin-bottom: 1rem; }
  ul { list-style: none; display: grid; gap: 0.6rem; }
  a { color: var(--on-ink-muted); text-decoration: none; }
  a:hover { color: var(--on-ink); }
  .legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; padding-block: 1.5rem 2rem; border-top: 1px solid rgb(255 255 255 / 0.08); font-size: 0.875rem; }
  @media (max-width: 860px) { .grid { grid-template-columns: 1fr 1fr; } .brand { grid-column: 1 / -1; } }
</style>
