<script lang="ts">
  import { page } from '$app/state';
  import { href, type Lang, LANG_NAME, otherLang, stripLang } from '../i18n.ts';
  import { PATH, UI } from '../content.ts';
  import Logo from './Logo.svelte';
  let { lang }: { lang: Lang } = $props();
  const items = [
    { path: PATH.services, label: UI.nav.services },
    { path: PATH.work, label: UI.nav.work },
    { path: PATH.approach, label: UI.nav.approach },
    { path: PATH.about, label: UI.nav.about },
  ] as const;
  const current = $derived(stripLang(page.url.pathname));
  const alternate = $derived(href(otherLang(lang), current));
</script>

<header class="bar">
  <div class="wrap row">
    <a class="home" href={href(lang, PATH.home)} aria-label="Winnza, {UI.home[lang]}"><Logo /></a>
    <nav aria-label={UI.menu[lang]}>
      <ul>
        {#each items as it (it.path)}
          <li><a href={href(lang, it.path)} aria-current={current.startsWith(it.path) ? 'page' : undefined}>{it.label[lang]}</a></li>
        {/each}
      </ul>
    </nav>
    <div class="end">
      <a class="lang" href={alternate} hreflang={otherLang(lang)} lang={otherLang(lang)}>{LANG_NAME[otherLang(lang)]}</a>
      <a class="btn btn-primary cta" href={href(lang, PATH.contact)}>{UI.cta[lang]}</a>
      <details class="mobile">
        <summary aria-label={UI.menu[lang]}><span></span><span></span><span></span></summary>
        <ul>
          {#each items as it (it.path)}<li><a href={href(lang, it.path)}>{it.label[lang]}</a></li>{/each}
          <li><a href={href(lang, PATH.contact)}>{UI.nav.contact[lang]}</a></li>
          <li><a href={alternate} hreflang={otherLang(lang)}>{LANG_NAME[otherLang(lang)]}</a></li>
        </ul>
      </details>
    </div>
  </div>
</header>

<style>
  .bar { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--ink) 92%, transparent); color: var(--on-ink); backdrop-filter: blur(10px); border-bottom: 1px solid rgb(255 255 255 / 0.08); }
  .row { display: flex; align-items: center; gap: 2rem; height: 4.25rem; }
  .home { text-decoration: none; color: var(--on-ink); }
  nav { flex: 1; }
  nav ul { list-style: none; display: flex; gap: 1.75rem; }
  nav a { text-decoration: none; color: var(--on-ink-muted); font-weight: 600; font-size: 0.95rem; }
  nav a:hover, nav a[aria-current='page'] { color: var(--on-ink); }
  .end { display: flex; align-items: center; gap: 1.1rem; }
  .lang { color: var(--on-ink-muted); font: 500 0.85rem/1 var(--mono); }
  .cta { padding: 0.65rem 1.1rem; font-size: 0.9rem; }
  .mobile { display: none; position: relative; }
  .mobile summary { list-style: none; cursor: pointer; display: grid; gap: 5px; padding: 0.5rem; }
  .mobile summary::-webkit-details-marker { display: none; }
  .mobile summary span { display: block; width: 22px; height: 2px; background: var(--on-ink); border-radius: 2px; }
  .mobile ul { list-style: none; position: absolute; right: 0; top: 2.75rem; min-width: 14rem; padding: 0.75rem; display: grid; gap: 0.25rem; background: var(--ink-2); border: 1px solid rgb(255 255 255 / 0.1); border-radius: var(--radius); }
  .mobile a { display: block; padding: 0.6rem 0.75rem; color: var(--on-ink); text-decoration: none; border-radius: 6px; }
  .mobile a:hover { background: rgb(255 255 255 / 0.06); }
  @media (max-width: 920px) {
    nav, .lang { display: none; }
    .row { justify-content: space-between; }
    .mobile { display: block; }
  }
  @media (max-width: 480px) { .cta { display: none; } }
</style>
