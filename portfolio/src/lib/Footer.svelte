<script lang="ts">
  import { LEGAL_PATH, type Lang } from './i18n.ts';
  import { SITE, UI } from './content.ts';
  let { lang }: { lang: Lang } = $props();
</script>

<footer class="wrap foot">
  <span>{SITE.owner} · {SITE.name}</span>
  <nav>
    <a href={SITE.github}>GitHub</a>
    <a href={LEGAL_PATH[lang]}>{UI.legal[lang]}</a>
  </nav>
</footer>

<style>
  .foot {
    display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between;
    padding-block: 2rem 3rem; border-top: 1px solid var(--line); color: var(--muted); font-size: 0.875rem;
  }
  nav { display: flex; gap: 1.25rem; }
  a { color: var(--muted); }
  a:hover { color: var(--ink); }
</style>
