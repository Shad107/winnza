<script lang="ts">
  /** L'en-tête sombre des pages intérieures : fil d'Ariane, titre, chapeau. */
  import { href, type Lang } from '../i18n.ts';
  import { PATH, UI } from '../content.ts';
  let { lang, title, lead, trail = [], eyebrow }: {
    lang: Lang; title: string; lead?: string; eyebrow?: string; trail?: readonly { label: string; path: string }[];
  } = $props();
</script>

<section class="head">
  <div class="wrap">
    <nav aria-label={UI.breadcrumb[lang]}>
      <ol>
        <li><a href={href(lang, PATH.home)}>{UI.home[lang]}</a></li>
        {#each trail as t (t.path)}<li><a href={href(lang, t.path)}>{t.label}</a></li>{/each}
      </ol>
    </nav>
    {#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
    <h1>{title}</h1>
    {#if lead}<p class="lead">{lead}</p>{/if}
  </div>
</section>

<style>
  .head { background: var(--ink); color: var(--on-ink); padding-block: 3.5rem 4rem; background-image: radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px); background-size: 22px 22px; }
  .wrap { display: grid; gap: 1rem; }
  ol { list-style: none; padding: 0; margin: 0 0 0.5rem; display: flex; flex-wrap: wrap; gap: 0.5rem; font-size: 0.875rem; }
  li + li::before { content: '/'; margin-right: 0.5rem; color: var(--on-ink-muted); }
  ol a { color: var(--on-ink-muted); text-decoration: none; }
  ol a:hover { color: var(--on-ink); }
  .eyebrow { color: #a3abff; }
  h1 { font-size: clamp(2.2rem, 5vw, 3.6rem); font-weight: 700; max-width: 20ch; }
  .lead { color: var(--on-ink-muted); font-size: 1.2rem; max-width: 60ch; }
</style>
