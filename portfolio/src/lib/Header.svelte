<script lang="ts">
  import { HOME_PATH, type Lang, otherLang } from './i18n.ts';
  import { SITE, UI } from './content.ts';
  let { lang, alternate }: { lang: Lang; alternate: string } = $props();
</script>

<header class="wrap bar">
  <a class="brand" href={HOME_PATH[lang]}>{SITE.name}</a>
  <a class="switch" href={alternate} hreflang={otherLang(lang)} lang={otherLang(lang)}>{UI.otherLang[lang]}</a>
</header>

<style>
  .bar { display: flex; justify-content: space-between; align-items: center; padding-block: 1.25rem; }
  .brand {
    font: 800 1.25rem/1 var(--display);
    font-stretch: 125%;
    text-decoration: none;
    letter-spacing: 0.02em;
  }
  .switch { font: 500 0.875rem/1 var(--mono); color: var(--muted); }
  .switch:hover { color: var(--ink); }
</style>
