<script lang="ts">
  import { href, type Lang } from '../i18n.ts';
  import { PATH, SITE, UI } from '../content.ts';
  import Icon from './Icon.svelte';
  let { lang }: { lang: Lang } = $props();
</script>

<section class="wrap band-wrap">
  <div class="band">
    <div>
      <h2>{UI.ctaBandTitle[lang]}</h2>
      <p>{UI.ctaBandBody[lang]}</p>
    </div>
    <div class="actions">
      <a class="btn btn-primary" href={href(lang, PATH.contact)}>{UI.cta[lang]} <Icon name="arrow" size={18} /></a>
      <a class="mail" href="mailto:{SITE.email}">{SITE.email}</a>
    </div>
  </div>
</section>

<style>
  .band-wrap { padding-block: 1rem 5rem; }
  .band { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 2rem; padding: clamp(2rem, 5vw, 3.25rem); border-radius: 16px; color: var(--on-ink); background: linear-gradient(120deg, var(--ink) 0%, #1f2a7a 100%); position: relative; overflow: hidden; }
  .band::after { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgb(255 255 255 / 0.08) 1px, transparent 1px); background-size: 22px 22px; pointer-events: none; }
  .band > * { position: relative; z-index: 1; }
  h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 700; }
  p { color: var(--on-ink-muted); margin-top: 0.5rem; max-width: 46ch; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; }
  .mail { color: var(--on-ink); }
</style>
