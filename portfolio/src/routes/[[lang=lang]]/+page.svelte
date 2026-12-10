<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { ACRONYM, DOMAIN_LABEL, DOMAIN_LEAD, DOMAINS, PATH, PRINCIPLES, SERVICES, SITE, STEPS, UI, WORK, servicesOf, workOf } from '#lib/content.ts';
  import { organization } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import Icon from '#lib/components/Icon.svelte';
  import WorkCard from '#lib/components/WorkCard.svelte';
  import CtaBand from '#lib/components/CtaBand.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
  const featured = WORK.filter((w) => w.featured);
  const stack = [...new Set([...SERVICES.flatMap((s) => s.stack)])];
</script>

<Seo {lang} title={SITE.name} description={SITE.description[lang]} jsonld={[organization(lang)]} />

<section class="hero">
  <div class="wrap grid">
    <div class="copy">
      <p class="eyebrow">{UI.heroKicker[lang]}</p>
      <h1>{UI.heroTitle[lang]}</h1>
      <p class="lead">{SITE.description[lang]}</p>
      <div class="actions">
        <a class="btn btn-primary" href={href(lang, PATH.contact)}>{UI.cta[lang]} <Icon name="arrow" size={18} /></a>
        <a class="btn btn-ghost" href={href(lang, PATH.work)}>{UI.seeWork[lang]}</a>
      </div>
      <ul class="acronym" aria-label="Winnza">
        {#each ACRONYM as a, i (i)}<li><b>{a.letter}</b>{a.word.slice(1)}</li>{/each}
      </ul>
    </div>
    <div class="visual" aria-hidden="true">
      <figure class="shot web"><img src="/hero/web.webp" alt="" width="1440" height="900" /></figure>
      <figure class="shot board"><img src="/hero/board.webp" alt="" width="1280" height="1231" /></figure>
      <span class="chip c1">ESP32-S3 · 433 / 868 MHz</span>
      <span class="chip c2">SSR · SEO · Stripe</span>
    </div>
  </div>
</section>

<section class="strip" aria-label={UI.stackTitle[lang]}>
  <div class="wrap">
    <p class="eyebrow">{UI.stackTitle[lang]}</p>
    <ul>{#each stack as t (t)}<li>{t}</li>{/each}</ul>
  </div>
</section>

<section class="wrap section">
  <div class="section-head">
    <p class="eyebrow">{UI.nav.services[lang]}</p>
    <h2>{UI.servicesTitle[lang]}</h2>
    <p>{UI.servicesLead[lang]}</p>
  </div>
  <div class="families">
    {#each DOMAINS as d (d)}
      <div class="family">
        <div class="fhead">
          <p class="eyebrow">{DOMAIN_LABEL[d][lang]}</p>
          <p class="flead">{DOMAIN_LEAD[d][lang]}</p>
        </div>
        {#each servicesOf(d) as s (s.id)}
          <article class="service">
            <span class="icon"><Icon name={s.icon} size={26} /></span>
            <div>
              <h3><a href={href(lang, `${PATH.services}/${s.id}`)}>{s.title[lang]}</a></h3>
              <p>{s.short[lang]}</p>
            </div>
            <span class="more"><Icon name="arrow" size={18} /></span>
          </article>
        {/each}
        <a class="fwork" href={href(lang, `${PATH.work}#${d}`)}>{UI.domainWork[d][lang]} ({workOf(d).length}) <Icon name="arrow" size={16} /></a>
      </div>
    {/each}
  </div>
</section>

<section class="alt">
  <div class="wrap section">
    <div class="section-head">
      <p class="eyebrow">{UI.nav.work[lang]}</p>
      <h2>{UI.featuredTitle[lang]}</h2>
      <p>{UI.featuredLead[lang]}</p>
    </div>
    <div class="work">
      {#each featured as w (w.id)}<WorkCard {lang} work={w} />{/each}
    </div>
    <p class="all"><a class="btn btn-ghost" href={href(lang, PATH.work)}>{UI.allWork[lang]} <Icon name="arrow" size={18} /></a></p>
  </div>
</section>

<section class="wrap section">
  <div class="section-head">
    <p class="eyebrow">{UI.nav.approach[lang]}</p>
    <h2>{UI.principlesTitle[lang]}</h2>
  </div>
  <div class="principles">
    {#each PRINCIPLES as p (p.title.en)}
      <article><h3>{p.title[lang]}</h3><p>{p.body[lang]}</p></article>
    {/each}
  </div>
  <h3 class="steps-title">{UI.stepsTitle[lang]}</h3>
  <ol class="steps">
    {#each STEPS as s, i (s.title.en)}
      <li><span class="n">{String(i + 1).padStart(2, '0')}</span><h4>{s.title[lang]}</h4><p>{s.body[lang]}</p></li>
    {/each}
  </ol>
</section>

<CtaBand {lang} />

<style>
  .hero { background: var(--ink); color: var(--on-ink); position: relative; overflow: hidden; }
  .hero::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px); background-size: 22px 22px; mask-image: linear-gradient(to bottom, #000 40%, transparent); }
  .hero::after { content: ''; position: absolute; width: 46rem; height: 46rem; right: -14rem; top: -18rem; background: radial-gradient(closest-side, rgb(67 83 255 / 0.45), transparent); pointer-events: none; }
  .grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 3rem; align-items: center; padding-block: clamp(3.5rem, 8vw, 6.5rem); }
  .copy { display: grid; gap: 1.4rem; }
  .copy .eyebrow { color: #a3abff; }
  h1 { font-size: clamp(2.5rem, 5.4vw, 4.2rem); font-weight: 700; letter-spacing: -0.03em; }
  .lead { color: var(--on-ink-muted); font-size: 1.15rem; max-width: 52ch; }
  .actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 0.4rem; }
  .acronym { list-style: none; display: flex; flex-wrap: wrap; gap: 0.35rem 1rem; margin-top: 1rem; font: 500 0.85rem/1 var(--mono); color: var(--on-ink-muted); }
  .acronym b { color: var(--accent-on-ink); font-weight: 600; }

  .visual { position: relative; min-height: 26rem; }
  .shot { position: absolute; margin: 0; border-radius: 12px; overflow: hidden; border: 1px solid rgb(255 255 255 / 0.14); box-shadow: 0 30px 60px rgb(0 0 0 / 0.45); }
  .shot img { width: 100%; height: 100%; object-fit: cover; }
  .web { width: 88%; top: 0; right: 0; aspect-ratio: 16 / 10; }
  .web img { object-position: top; }
  .board { width: 52%; bottom: 0; left: 0; aspect-ratio: 1; }
  .chip { position: absolute; padding: 0.5rem 0.8rem; border-radius: 999px; font: 500 0.8rem/1 var(--mono); background: rgb(11 16 38 / 0.85); border: 1px solid rgb(255 255 255 / 0.18); color: var(--on-ink); backdrop-filter: blur(6px); }
  .c1 { left: 4%; top: 46%; }
  .c2 { right: 2%; bottom: 8%; }

  .strip { border-bottom: 1px solid var(--line); background: var(--surface); }
  .strip .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 2.5rem; padding-block: 1.6rem; }
  .strip ul { list-style: none; display: flex; flex-wrap: wrap; gap: 0.6rem 1.75rem; color: var(--muted); font-weight: 700; font-size: 0.95rem; }

  .families { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; }
  .family { display: flex; flex-direction: column; gap: 1rem; padding: 1.75rem; border-radius: calc(var(--radius) + 6px); background: var(--surface); border: 1px solid var(--line); }
  .fhead { display: grid; gap: 0.5rem; padding-bottom: 0.5rem; }
  .flead { color: var(--muted); }
  .service { position: relative; display: grid; grid-template-columns: auto 1fr auto; gap: 1rem; align-items: center; padding: 1.1rem 1.2rem; background: var(--ground); border: 1px solid var(--line); border-radius: var(--radius); transition: border-color 0.2s, transform 0.2s; }
  .service:hover { border-color: var(--brand); transform: translateY(-2px); }
  .icon { display: inline-grid; place-items: center; width: 3rem; height: 3rem; border-radius: 12px; background: var(--brand-soft); color: var(--brand); }
  .service h3 { font-size: 1.15rem; margin-bottom: 0.25rem; }
  .service h3 a { text-decoration: none; }
  .service h3 a::after { content: ''; position: absolute; inset: 0; }
  .service p { color: var(--muted); font-size: 0.97rem; }
  .more { color: var(--brand); }
  .fwork { align-self: flex-start; display: inline-flex; align-items: center; gap: 0.4rem; margin-top: auto; padding-top: 0.25rem; color: var(--brand); font-weight: 700; font-size: 0.95rem; text-decoration: none; }

  .alt { background: var(--surface); border-block: 1px solid var(--line); }
  .work { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
  .all { margin-top: 2.5rem; color: var(--brand); }

  .principles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2rem; }
  .principles h3 { font-size: 1.15rem; margin-bottom: 0.6rem; padding-top: 1rem; border-top: 2px solid var(--brand); }
  .principles p { color: var(--muted); }
  .steps-title { font-size: 1.5rem; margin: 4rem 0 1.75rem; }
  .steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.5rem; counter-reset: s; }
  .steps li { padding: 1.5rem; border-radius: var(--radius); background: var(--surface); border: 1px solid var(--line); display: grid; gap: 0.5rem; align-content: start; }
  .n { font: 600 0.85rem/1 var(--mono); color: var(--accent); }
  .steps h4 { font-size: 1.1rem; }
  .steps p { color: var(--muted); font-size: 0.98rem; }

  @media (max-width: 960px) {
    .grid { grid-template-columns: 1fr; }
    .visual { min-height: 20rem; }
    .families, .work { grid-template-columns: 1fr; }
    .principles, .steps { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 560px) { .principles, .steps { grid-template-columns: 1fr; } .visual { min-height: 15rem; } }
</style>
