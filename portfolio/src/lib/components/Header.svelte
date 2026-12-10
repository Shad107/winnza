<script lang="ts">
  /**
   * L'en-tête : le logo, un menu par famille (logiciel, matériel) qui ouvre ses services et ses projets,
   * les pages générales, le choix de la langue et l'appel à démarrer un projet.
   */
  import { page } from '$app/state';
  import { href, LANG, LANGS, type Lang, stripLang } from '../i18n.ts';
  import { DOMAIN_LABEL, DOMAIN_LEAD, DOMAINS, PATH, UI, servicesOf, workOf } from '../content.ts';
  import Logo from './Logo.svelte';
  import Icon from './Icon.svelte';
  let { lang }: { lang: Lang } = $props();
  const pages = [
    { path: PATH.work, label: UI.nav.work },
    { path: PATH.approach, label: UI.nav.approach },
    { path: PATH.pricing, label: UI.nav.pricing },
    { path: PATH.about, label: UI.nav.about },
  ] as const;
  const current = $derived(stripLang(page.url.pathname));
</script>

<header class="bar">
  <div class="wrap row">
    <a class="home" href={href(lang, PATH.home)} aria-label="Winnza, {UI.home[lang]}"><Logo /></a>
    <nav aria-label={UI.menu[lang]}>
      <ul class="top">
        {#each DOMAINS as d (d)}
          <li class="menu">
            <a class="trigger" href={href(lang, `${PATH.services}#${d}`)}>{DOMAIN_LABEL[d][lang]}<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg></a>
            <div class="panel">
              <div class="col">
                <p class="eyebrow">{UI.nav.services[lang]}</p>
                {#each servicesOf(d) as s (s.id)}
                  <a class="svc" href={href(lang, `${PATH.services}/${s.id}`)}>
                    <span class="ic"><Icon name={s.icon} size={22} /></span>
                    <span><b>{s.title[lang]}</b><small>{s.short[lang]}</small></span>
                  </a>
                {/each}
              </div>
              <div class="col side">
                <p class="eyebrow">{UI.domainWork[d][lang]}</p>
                <ul>
                  {#each workOf(d) as w (w.id)}<li><a href={href(lang, `${PATH.work}/${w.id}`)}>{w.title}</a></li>{/each}
                </ul>
                <p class="lead">{DOMAIN_LEAD[d][lang]}</p>
              </div>
            </div>
          </li>
        {/each}
        {#each pages as it (it.path)}
          <li><a href={href(lang, it.path)} aria-current={current.startsWith(it.path) ? 'page' : undefined}>{it.label[lang]}</a></li>
        {/each}
      </ul>
    </nav>
    <div class="end">
      <div class="langs" role="group" aria-label="Langue / Language">
        {#each LANGS as l (l)}
          <a href={href(l, current)} hreflang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>{l.toUpperCase()}</a>
        {/each}
      </div>
      <a class="btn btn-primary cta" href={href(lang, PATH.contact)}>{UI.cta[lang]}</a>
      <details class="mobile">
        <summary aria-label={UI.menu[lang]}><span></span><span></span><span></span></summary>
        <div class="sheet">
          {#each DOMAINS as d (d)}
            <p class="eyebrow">{DOMAIN_LABEL[d][lang]}</p>
            {#each servicesOf(d) as s (s.id)}<a href={href(lang, `${PATH.services}/${s.id}`)}>{s.title[lang]}</a>{/each}
            <a class="sub" href={href(lang, `${PATH.work}#${d}`)}>{UI.domainWork[d][lang]}</a>
          {/each}
          <hr />
          {#each pages as it (it.path)}<a href={href(lang, it.path)}>{it.label[lang]}</a>{/each}
          <a href={href(lang, PATH.contact)}>{UI.nav.contact[lang]}</a>
          <a href={href(lang === LANG.fr ? LANG.en : LANG.fr, current)}>{lang === LANG.fr ? 'English' : 'Français'}</a>
        </div>
      </details>
    </div>
  </div>
</header>

<style>
  .bar { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--ink) 94%, transparent); color: var(--on-ink); backdrop-filter: blur(12px); border-bottom: 1px solid rgb(255 255 255 / 0.07); transition: box-shadow 0.2s; }
  /* L'ombre vient avec le défilement, sans JavaScript : animation pilotée par le défilement. */
  @supports (animation-timeline: scroll()) {
    .bar { animation: lift linear both; animation-timeline: scroll(); animation-range: 0 80px; }
  }
  @keyframes lift { from { box-shadow: none; } to { box-shadow: 0 10px 30px rgb(0 0 0 / 0.28); } }
  .row { display: flex; align-items: center; gap: 2.5rem; height: 4.75rem; }
  .home { text-decoration: none; color: var(--on-ink); flex: none; }
  nav { flex: 1; align-self: stretch; }
  .top { list-style: none; display: flex; gap: 0.25rem; height: 100%; align-items: center; }
  .top > li { position: relative; height: 100%; display: flex; align-items: center; }
  .top > li > a { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.55rem 0.85rem; border-radius: 8px; text-decoration: none; color: var(--on-ink-muted); font-weight: 600; font-size: 0.95rem; transition: color 0.15s, background 0.15s; }
  .top > li > a:hover, .menu:focus-within > a, .menu:hover > a { color: var(--on-ink); background: rgb(255 255 255 / 0.06); }
  .top > li > a[aria-current='page'] { color: var(--on-ink); box-shadow: inset 0 -2px 0 var(--accent-on-ink); border-radius: 8px 8px 0 0; }
  .trigger svg { transition: transform 0.2s; opacity: 0.7; }
  .menu:hover .trigger svg, .menu:focus-within .trigger svg { transform: rotate(180deg); }

  .panel { position: absolute; top: calc(100% - 0.4rem); left: -0.5rem; width: min(44rem, 80vw); display: grid; grid-template-columns: 1.35fr 1fr; gap: 1.5rem; padding: 1.4rem; border-radius: 14px; background: var(--surface); color: var(--text); border: 1px solid var(--line); box-shadow: 0 24px 60px rgb(11 16 38 / 0.28); opacity: 0; visibility: hidden; transform: translateY(6px); transition: opacity 0.18s, transform 0.18s, visibility 0.18s; }
  .menu:hover .panel, .menu:focus-within .panel { opacity: 1; visibility: visible; transform: none; }
  .col { display: grid; gap: 0.5rem; align-content: start; }
  .col .eyebrow { margin-bottom: 0.35rem; }
  .svc { display: grid; grid-template-columns: auto 1fr; gap: 0.85rem; align-items: start; padding: 0.75rem; border-radius: 10px; text-decoration: none; transition: background 0.15s; }
  .svc:hover, .svc:focus-visible { background: var(--brand-soft); }
  .svc b { display: block; font-family: var(--display); font-size: 0.98rem; }
  .svc small { display: block; color: var(--muted); font-size: 0.85rem; line-height: 1.45; margin-top: 0.15rem; }
  .ic { display: inline-grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 10px; background: var(--brand-soft); color: var(--brand); }
  .side { padding: 0.75rem 1rem; border-radius: 10px; background: var(--ground); border: 1px solid var(--line); }
  .side ul { list-style: none; display: grid; gap: 0.2rem; }
  .side a { display: block; padding: 0.3rem 0; text-decoration: none; font-weight: 600; font-size: 0.93rem; }
  .side a:hover { color: var(--brand); }
  .side .lead { margin-top: 0.5rem; color: var(--muted); font-size: 0.82rem; line-height: 1.45; }

  .end { display: flex; align-items: center; gap: 1rem; flex: none; }
  .langs { display: inline-flex; padding: 3px; border-radius: 999px; border: 1px solid rgb(255 255 255 / 0.14); }
  .langs a { padding: 0.3rem 0.6rem; border-radius: 999px; font: 600 0.75rem/1 var(--mono); color: var(--on-ink-muted); text-decoration: none; }
  .langs a[aria-current='true'] { background: rgb(255 255 255 / 0.12); color: var(--on-ink); }
  .cta { padding: 0.7rem 1.2rem; font-size: 0.9rem; }

  .mobile { display: none; position: relative; }
  .mobile summary { list-style: none; cursor: pointer; display: grid; gap: 5px; padding: 0.5rem; }
  .mobile summary::-webkit-details-marker { display: none; }
  .mobile summary span { display: block; width: 22px; height: 2px; background: var(--on-ink); border-radius: 2px; }
  .sheet { position: absolute; right: 0; top: 2.9rem; width: min(20rem, 88vw); padding: 1rem; display: grid; gap: 0.15rem; background: var(--ink-2); border: 1px solid rgb(255 255 255 / 0.1); border-radius: 14px; box-shadow: 0 24px 60px rgb(0 0 0 / 0.4); }
  .sheet .eyebrow { color: #a3abff; padding: 0.75rem 0.75rem 0.25rem; }
  .sheet a { display: block; padding: 0.55rem 0.75rem; color: var(--on-ink); text-decoration: none; border-radius: 6px; }
  .sheet a.sub { color: var(--on-ink-muted); font-size: 0.9rem; }
  .sheet a:hover { background: rgb(255 255 255 / 0.06); }
  .sheet hr { border: 0; border-top: 1px solid rgb(255 255 255 / 0.1); margin: 0.5rem 0; }

  @media (max-width: 1060px) {
    nav, .langs { display: none; }
    .row { justify-content: space-between; height: 4.25rem; }
    .mobile { display: block; }
  }
  @media (max-width: 480px) { .cta { display: none; } }
  @media (prefers-reduced-motion: reduce) { .panel, .trigger svg { transition: none; } }
</style>
