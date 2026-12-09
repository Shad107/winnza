<script lang="ts">
  import { HOME_PATH, LANG, type Lang, otherLang } from './i18n.ts';
  import { ACRONYM, KIND_LABEL, SERVICES, SITE, UI, WORK } from './content.ts';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  let { lang }: { lang: Lang } = $props();
  const mail = $derived(`mailto:${SITE.email}?subject=${encodeURIComponent(lang === LANG.fr ? 'Projet' : 'Project')}`);
</script>

<svelte:head>
  <title>{SITE.name} · {SITE.owner}</title>
  <meta name="description" content={SITE.metaDescription[lang]} />
  <link rel="alternate" hreflang={otherLang(lang)} href={HOME_PATH[otherLang(lang)]} />
</svelte:head>

<Header {lang} alternate={HOME_PATH[otherLang(lang)]} />

<main>
  <section class="wrap hero">
    <div class="pitch">
      <h1>{SITE.name}</h1>
      <p class="tagline">{SITE.tagline[lang]}</p>
      <p class="intro">{SITE.intro[lang]}</p>
      <a class="cta" href={mail}>{UI.contactButton[lang]}</a>
    </div>

    <figure class="header-pins" aria-label="{UI.pinout[lang]} : {ACRONYM.map((p) => p.word).join(', ')}">
      <figcaption class="label">J1 · {UI.pinout[lang]}</figcaption>
      <ol>
        {#each ACRONYM as pin, i (i)}
          <li>
            <span class="num">{i + 1}</span>
            <span class="pad" class:square={i === 0} aria-hidden="true"></span>
            <span class="letter">{pin.letter}</span>
            <span class="word">{pin.word}</span>
          </li>
        {/each}
      </ol>
    </figure>
  </section>

  <section class="wrap block">
    <h2>{UI.servicesTitle[lang]}</h2>
    <div class="services">
      {#each SERVICES as s (s.id)}
        <article>
          <h3>{s.title[lang]}</h3>
          <p>{s.body[lang]}</p>
        </article>
      {/each}
    </div>
  </section>

  <section class="wrap block" id="work">
    <h2>{UI.workTitle[lang]}</h2>
    <p class="lead">{UI.workIntro[lang]}</p>
    <div class="grid">
      {#each WORK as w (w.id)}
        <article class="card">
          <img src={w.image.src} alt={w.image.alt[lang]} loading="lazy" width="1280" height="800" />
          <div class="body">
            <span class="label">{KIND_LABEL[w.kind][lang]}</span>
            <h3>{w.title}</h3>
            <p>{w.summary[lang]}</p>
            <ul class="stack">
              {#each w.stack as t (t)}<li>{t}</li>{/each}
            </ul>
            <p class="links">
              {#each w.links as l (l.href)}<a href={l.href}>{l.label[lang]} ↗</a>{/each}
            </p>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section class="wrap block contact">
    <h2>{UI.contactTitle[lang]}</h2>
    <p>{UI.contactBody[lang]}</p>
    <a class="cta" href={mail}>{SITE.email}</a>
  </section>
</main>

<Footer {lang} />

<style>
  .hero {
    display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 3rem;
    align-items: center; padding-block: 3rem 4rem;
  }
  h1 { font-size: clamp(3rem, 9vw, 6.5rem); font-weight: 800; font-stretch: 125%; letter-spacing: -0.01em; }
  .tagline { font: 600 clamp(1.25rem, 2.4vw, 1.6rem)/1.3 var(--body); margin-top: 1rem; }
  .intro { color: var(--muted); max-width: 58ch; margin-top: 1rem; }
  .cta {
    display: inline-block; margin-top: 1.75rem; padding: 0.8rem 1.4rem; border-radius: 4px;
    background: var(--mask); color: var(--mask-ink); font-weight: 600; text-decoration: none;
  }
  .cta:hover { filter: brightness(1.08); }

  /* le connecteur J1 : broche 1 carrée, les autres rondes, comme sur une empreinte KiCad */
  .header-pins {
    margin: 0; padding: 1.5rem 1.75rem; background: var(--mask); color: var(--mask-ink);
    border-radius: 6px;
  }
  .header-pins .label { color: inherit; opacity: 0.75; }
  ol { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: 0.55rem; }
  li { display: grid; grid-template-columns: 1.5rem 1.4rem 2rem 1fr; align-items: center; gap: 0.6rem; }
  .num { font: 500 0.75rem/1 var(--mono); opacity: 0.7; text-align: right; font-variant-numeric: tabular-nums; }
  .pad { width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--copper); box-shadow: inset 0 0 0 0.3rem color-mix(in srgb, var(--copper) 55%, #000); }
  .pad.square { border-radius: 2px; }
  .letter { font: 800 1.6rem/1 var(--display); font-stretch: 125%; }
  .word { font: 500 1rem/1 var(--mono); }

  .block { padding-block: 3.5rem; border-top: 1px solid var(--line); }
  h2 { font-size: clamp(1.75rem, 3.5vw, 2.4rem); font-weight: 800; font-stretch: 112%; }
  .lead { color: var(--muted); margin-top: 0.5rem; }
  .services { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; margin-top: 2rem; }
  .services h3 { font-size: 1.2rem; font-stretch: 112%; margin-bottom: 0.6rem; }
  .services p { color: var(--muted); }

  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; margin-top: 2rem; }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; }
  .card img { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-bottom: 1px solid var(--line); background: var(--chip); }
  .body { padding: 1.25rem 1.4rem 1.4rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
  .card h3 { font-size: 1.35rem; font-stretch: 112%; }
  .card p { color: var(--muted); }
  .stack { list-style: none; padding: 0; margin: 0.2rem 0 0; display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .stack li { display: block; font: 500 0.75rem/1 var(--mono); padding: 0.35rem 0.5rem; background: var(--chip); border-radius: 3px; color: var(--ink); }
  .links { margin-top: auto; padding-top: 0.4rem; display: flex; flex-wrap: wrap; gap: 1.25rem; }
  .links a { color: var(--mask); font-weight: 600; text-decoration: none; }
  .links a:hover { text-decoration: underline; }

  .contact p { color: var(--muted); max-width: 60ch; margin-top: 0.75rem; }

  @media (max-width: 860px) {
    .hero { grid-template-columns: 1fr; }
    .services, .grid { grid-template-columns: 1fr; }
  }
</style>
