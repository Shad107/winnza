<script lang="ts">
  import { CONTACT, OFFERS, PATH, PRICING, PROJECT_TYPE, PROJECT_TYPE_LABEL, SITE, UI } from '#lib/content.ts';
  import { CONTACT_RESULT } from '#lib/contact-result.ts';
  import { breadcrumbs } from '#lib/seo.ts';
  import Seo from '#lib/components/Seo.svelte';
  import PageHead from '#lib/components/PageHead.svelte';
  let { data, form } = $props();
  const lang = $derived(data.lang);
  const v = $derived(form && 'values' in form ? form.values : undefined);
  const offer = $derived(OFFERS.find((o) => o.id === data.offer));
  const type = $derived(v?.type ?? offer?.projectType);
  const message = $derived(v?.message ?? (offer ? `${PRICING.offerPrefix[lang]} ${offer.title[lang]}\n\n` : ''));
</script>

<Seo {lang} title={CONTACT.title[lang]} description={CONTACT.lead[lang]}
  jsonld={[breadcrumbs(lang, [{ name: UI.home[lang], path: PATH.home }, { name: UI.nav.contact[lang], path: PATH.contact }])]} />
<PageHead {lang} title={CONTACT.title[lang]} lead={CONTACT.lead[lang]} />

<section class="wrap section body">
  {#if form?.result === CONTACT_RESULT.sent}
    <p class="notice ok" role="status">{CONTACT.sent[lang]}</p>
  {:else}
    <form method="POST">
      {#if form?.result === CONTACT_RESULT.invalid}<p class="notice bad" role="alert">{CONTACT.invalid[lang]}</p>{/if}
      {#if form?.result === CONTACT_RESULT.failed}<p class="notice bad" role="alert">{CONTACT.failed[lang]} <a href="mailto:{SITE.email}">{SITE.email}</a></p>{/if}
      <div class="row">
        <label>{CONTACT.name[lang]}<input name="name" required maxlength="120" autocomplete="name" value={v?.name ?? ''} /></label>
        <label>{CONTACT.email[lang]}<input name="email" type="email" required maxlength="190" autocomplete="email" value={v?.email ?? ''} /></label>
      </div>
      <div class="row">
        <label>{CONTACT.company[lang]}<input name="company" maxlength="120" autocomplete="organization" value={v?.company ?? ''} /></label>
        <label>{CONTACT.type[lang]}
          <select name="type">
            {#each Object.values(PROJECT_TYPE) as t (t)}<option value={t} selected={type === t}>{PROJECT_TYPE_LABEL[t][lang]}</option>{/each}
          </select>
        </label>
      </div>
      <label>{CONTACT.message[lang]}<textarea name="message" required minlength="10" maxlength="5000" rows="7">{message}</textarea></label>
      <label class="trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" /></label>
      <button class="btn btn-primary" type="submit">{CONTACT.send[lang]}</button>
    </form>
  {/if}
  <aside>
    <p>{CONTACT.direct[lang]}</p>
    <a class="mail" href="mailto:{SITE.email}">{SITE.email}</a>
    <p class="where">{SITE.owner} · {SITE.area[lang]}</p>
  </aside>
</section>

<style>
  .body { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 3rem; align-items: start; }
  form { display: grid; gap: 1.25rem; padding: 2rem; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
  label { display: grid; gap: 0.45rem; font-weight: 600; font-size: 0.95rem; }
  input, select, textarea { font: 400 1rem/1.5 var(--body); color: var(--text); background: var(--ground); border: 1px solid var(--line); border-radius: 8px; padding: 0.75rem 0.9rem; width: 100%; }
  input:focus, select:focus, textarea:focus { border-color: var(--brand); }
  button { justify-self: start; }
  .trap { position: absolute; left: -10000px; }
  .notice { padding: 1rem 1.25rem; border-radius: 8px; }
  .ok { background: var(--brand-soft); }
  .bad { background: color-mix(in srgb, var(--danger) 15%, transparent); }
  aside { padding: 2rem; border-radius: var(--radius); background: var(--ink); color: var(--on-ink); display: grid; gap: 0.75rem; }
  aside p { color: var(--on-ink-muted); }
  .mail { color: var(--on-ink); font: 700 1.2rem/1.3 var(--display); word-break: break-all; }
  .where { font-size: 0.9rem; }
  @media (max-width: 860px) { .body, .row { grid-template-columns: 1fr; } }
</style>
