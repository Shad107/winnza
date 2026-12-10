<script lang="ts">
  import { href } from '#lib/i18n.ts';
  import { euros, ORDER, OFFERS, PATH, PRICING, QUESTION_KIND, questionsOf, SITE } from '#lib/content.ts';
  import { CONTACT_RESULT } from '#lib/contact-result.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  let { data, form } = $props();
  const lang = $derived(data.lang);
  const offer = $derived(OFFERS.find((o) => o.id === data.offer));
  const v = $derived(form && 'values' in form ? form.values : undefined);
  const rules = $derived(data.rules);
  const mb = (n: number) => Math.round(n / 1024 / 1024);
</script>

{#if offer}
<Seo {lang} title="{ORDER.title[lang]} : {offer.title[lang]}" description={ORDER.lead[lang]} noindex />
<PageHead {lang} title={offer.title[lang]} lead={ORDER.lead[lang]} eyebrow={ORDER.title[lang]} />
<section class="wrap section body">
  <form method="POST" enctype="multipart/form-data">
    {#if form?.result === CONTACT_RESULT.invalid}<p class="notice bad" role="alert">{ORDER.invalid[lang]}</p>{/if}
    {#if form?.result === CONTACT_RESULT.filesRefused}<p class="notice bad" role="alert">{ORDER.filesRefused[lang]}</p>{/if}
    {#if form?.result === CONTACT_RESULT.filesInfected}<p class="notice bad" role="alert">{ORDER.filesInfected[lang]}</p>{/if}
    {#if form?.result === CONTACT_RESULT.scanUnavailable}<p class="notice bad" role="alert">{ORDER.scanUnavailable[lang]}</p>{/if}
    {#if form?.result === CONTACT_RESULT.failed}<p class="notice bad" role="alert">{ORDER.failed[lang]} <a href="mailto:{SITE.email}">{SITE.email}</a></p>{/if}
    {#each questionsOf(offer) as q (q.id)}
      <label>
        <span>{q.label[lang]}{#if q.optional} <small>{ORDER.optional[lang]}</small>{/if}</span>
        {#if q.kind === QUESTION_KIND.choice}
          <select name={q.id} required={!q.optional}>
            <option value="" disabled selected={!v?.[q.id]}>{ORDER.choose[lang]}</option>
            {#each q.options ?? [] as o (o.value)}<option value={o.value} selected={v?.[q.id] === o.value}>{o.label[lang]}</option>{/each}
          </select>
        {:else if q.kind === QUESTION_KIND.text}
          <textarea name={q.id} required={!q.optional} maxlength="2000" rows="4">{v?.[q.id] ?? ''}</textarea>
        {:else}
          <input name={q.id} required={!q.optional} maxlength="200" value={v?.[q.id] ?? ''}
            type={q.id === 'email' ? 'email' : 'text'} autocomplete={q.id === 'email' ? 'email' : q.id === 'name' ? 'name' : q.id === 'company' ? 'organization' : 'off'} />
        {/if}
        {#if q.hint}<small class="hint">{q.hint[lang]}</small>{/if}
      </label>
    {/each}
    {#if rules}
      <label>
        <span>{ORDER.documents[lang]} <small>{ORDER.optional[lang]}</small></span>
        <input name="files" type="file" multiple accept={rules.extensions.map((e) => `.${e}`).join(',')} />
        {#if 'documents' in offer}<small class="hint">{offer.documents[lang]}</small>{/if}
        <small class="hint">{ORDER.limits[lang](rules.maxFiles, mb(rules.maxFileBytes), mb(rules.maxTotalBytes))} {ORDER.scanned[lang]}</small>
        {#if form && 'hadFiles' in form && form.hadFiles}<small class="again" role="alert">{ORDER.filesAgain[lang]}</small>{/if}
      </label>
    {/if}
    <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" /></label>
    <button class="btn btn-primary" type="submit">{ORDER.submit[lang]}</button>
  </form>
  <aside>
    <p class="name">{offer.title[lang]}</p>
    <p class="price">{euros(lang, offer.price)} <span>{PRICING.per[offer.billing][lang]}</span></p>
    <p>{PRICING.paid[offer.billing][lang]}</p>
    <p>{offer.delay[lang]}</p>
    <p class="small">{PRICING.secure[lang]} <a href={href(lang, PATH.terms)}>{PRICING.terms[lang]}</a></p>
  </aside>
</section>
{/if}

<style>
  .body { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 3rem; align-items: start; }
  form { display: grid; gap: 1.25rem; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
  label { display: grid; gap: 0.45rem; font-weight: 600; font-size: 0.95rem; }
  small { font-weight: 400; color: var(--muted); }
  input, select, textarea { font: 400 1rem/1.5 var(--body); color: var(--text); background: var(--ground); border: 1px solid var(--line); border-radius: 8px; padding: 0.75rem 0.9rem; width: 100%; }
  input:focus, select:focus, textarea:focus { border-color: var(--brand); }
  button { justify-self: start; }
  input[type='file'] { padding: 0.6rem; cursor: pointer; }
  .again { color: var(--danger); font-weight: 600; }
  .trap { position: absolute; left: -10000px; }
  .notice { padding: 1rem 1.25rem; border-radius: 8px; }
  .bad { background: color-mix(in srgb, var(--danger) 15%, transparent); }
  aside { padding: 2rem; border-radius: var(--radius); background: var(--ink); color: var(--on-ink); display: grid; gap: 0.6rem; }
  aside p { color: var(--on-ink-muted); }
  aside a { color: var(--on-ink); }
  .name { color: var(--on-ink); font: 700 1.2rem/1.3 var(--display); }
  .price { color: var(--on-ink); font: 700 2rem/1 var(--display); }
  .price span { font-size: 1rem; color: var(--on-ink-muted); }
  /* la mention du paiement : en tout petit (demande d'Olivier du 2026-12-10) */
  .small { font-size: 0.75rem; line-height: 1.4; }
  @media (max-width: 860px) { .body { grid-template-columns: 1fr; } }
</style>
