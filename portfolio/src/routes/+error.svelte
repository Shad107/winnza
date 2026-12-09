<script lang="ts">
  import { page } from '$app/state';
  import { href, langFromPath } from '#lib/i18n.ts';
  import { PATH, UI } from '#lib/content.ts';
  const lang = $derived(langFromPath(page.url.pathname));
</script>

<svelte:head><title>{page.status} · Winnza</title><meta name="robots" content="noindex" /></svelte:head>
<section class="wrap err">
  <p class="eyebrow">{page.status}</p>
  <h1>{UI.notFound[lang]}</h1>
  <a class="btn btn-primary" href={href(lang, PATH.home)}>{UI.backHome[lang]}</a>
</section>

<style>
  .err { padding-block: 7rem; display: grid; gap: 1.25rem; justify-items: start; }
  h1 { font-size: clamp(2rem, 4vw, 3rem); }
</style>
