<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { DAY_RATE, DOMAIN_LABEL, DOMAIN_LEAD, DOMAINS, euros, OFFERS, PATH, PRICING, PRIVATE_PATH, UI } from '#lib/content.ts';
  import { breadcrumbs, offerLd } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  import Icon from '#lib/components/Icon.svelte';
  let { data } = $props();
  const lang = $derived(data.lang);
  const offersOf = (d: (typeof DOMAINS)[number]) => OFFERS.filter((o) => o.domain === d);
</script>

<Seo {lang} title={PRICING.seoTitle[lang]} description={PRICING.lead[lang]}
  jsonld={[breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: PRICING.title[lang], path: PATH.pricing }]), ...OFFERS.map((o) => offerLd(lang, o))]} />
<PageHead {lang} title={PRICING.title[lang]} lead={PRICING.lead[lang]} />

{#each DOMAINS as d (d)}
  <section class="wrap section family" id={d}>
    <div class="section-head">
      <p class="eyebrow">{DOMAIN_LABEL[d][lang]}</p>
      <p class="flead">{DOMAIN_LEAD[d][lang]}</p>
    </div>
    <div class="offers">
      {#each offersOf(d) as o (o.id)}
        <article class="offer" id={o.id}>
          <h2>{o.title[lang]}</h2>
          <p class="price"><b>{euros(lang, o.price)}</b> <span>{PRICING.per[o.billing][lang]}</span></p>
          <p class="paid">{PRICING.paid[o.billing][lang]}</p>
          <p class="lead">{o.lead[lang]}</p>
          <ul>{#each o.includes as i (i.en)}<li><Icon name="check" size={18} />{i[lang]}</li>{/each}</ul>
          <p class="delay">{o.delay[lang]}</p>
          {#if 'note' in o}<p class="note">{o.note[lang]}</p>{/if}
          {#if 'checkout' in o}
            <div class="actions">
              <a class="btn btn-primary" href="{href(lang, PRIVATE_PATH.order)}?offer={o.id}" rel="nofollow">{PRICING.order[lang]} <Icon name="arrow" size={18} /></a>
              <a class="ask" href="{href(lang, PATH.contact)}?offer={o.id}">{PRICING.ask[lang]}</a>
            </div>
          {:else}
            <a class="btn btn-primary" href="{href(lang, PATH.contact)}?offer={o.id}">{PRICING.request[lang]} <Icon name="arrow" size={18} /></a>
          {/if}
        </article>
      {/each}
    </div>
  </section>
{/each}

<section class="wrap section custom">
  <div>
    <h2>{PRICING.customTitle[lang]}</h2>
    <p>{PRICING.custom[lang]}</p>
  </div>
  <div class="rate">
    <span>{PRICING.dayRate[lang]}</span>
    <b>{euros(lang, DAY_RATE)}</b>
    <a class="btn btn-ghost" href={href(lang, PATH.contact)}>{UI.cta[lang]}</a>
  </div>
</section>
<p class="wrap vat">{PRICING.vat[lang]} {PRICING.secure[lang]} <a href={href(lang, PATH.terms)}>{PRICING.terms[lang]}</a></p>

<style>
  .family { scroll-margin-top: 5rem; padding-bottom: 0; }
  .section-head { margin-bottom: 2rem; }
  .flead { color: var(--muted); font-size: 1.2rem; }
  .offers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
  .offer { scroll-margin-top: 6rem; display: flex; flex-direction: column; gap: 0.85rem; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: calc(var(--radius) + 4px); box-shadow: var(--shadow); }
  .offer:target { border-color: var(--brand); }
  h2 { font-size: 1.3rem; }
  .price { display: flex; align-items: baseline; gap: 0.4rem; }
  .price b { font: 700 2.4rem/1 var(--display); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .price span { color: var(--muted); font-weight: 600; }
  .paid { font: 500 0.8rem/1.3 var(--mono); color: var(--accent); text-transform: uppercase; letter-spacing: 0.06em; }
  .lead { color: var(--muted); }
  ul { list-style: none; display: grid; gap: 0.55rem; padding-top: 0.85rem; border-top: 1px solid var(--line); }
  li { display: grid; grid-template-columns: auto 1fr; gap: 0.6rem; align-items: start; font-size: 0.97rem; }
  li :global(svg) { color: var(--brand); margin-top: 0.2rem; }
  .delay { font-size: 0.92rem; font-weight: 600; }
  .note { font-size: 0.9rem; color: var(--muted); }
  .offer > .btn, .actions { margin-top: auto; align-self: flex-start; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem 1.1rem; }
  .ask { font-size: 0.92rem; font-weight: 600; color: var(--muted); }
  .ask:hover { color: var(--accent); }
  .custom { display: grid; grid-template-columns: 1.6fr 1fr; gap: 2.5rem; align-items: center; margin-top: clamp(3rem, 6vw, 4.5rem); padding: 2.5rem; border-radius: calc(var(--radius) + 6px); background: var(--ink); color: var(--on-ink); }
  .custom h2 { font-size: 1.7rem; margin-bottom: 0.75rem; }
  .custom p { color: var(--on-ink-muted); }
  .rate { display: grid; gap: 0.6rem; justify-items: start; }
  .rate span { font: 600 0.8rem/1 var(--mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent-on-ink); }
  .rate b { font: 700 2.4rem/1 var(--display); }
  .rate .btn { color: var(--on-ink); border-color: rgb(255 255 255 / 0.3); }
  .vat { color: var(--muted); font-size: 0.75rem; padding-block: 1.5rem 4rem; }
  @media (max-width: 1000px) { .offers { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 700px) { .offers, .custom { grid-template-columns: 1fr; } }
</style>
