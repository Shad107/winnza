<script lang="ts">
  import { href, type Lang } from '../i18n.ts';
  import { FIT, KIND_LABEL, PATH, UI, type Work } from '../content.ts';
  import Icon from './Icon.svelte';
  let { lang, work }: { lang: Lang; work: Work } = $props();
</script>

<article class="card">
  <a class="media" href={href(lang, `${PATH.work}/${work.id}`)} tabindex="-1" aria-hidden="true">
    <img src={work.image.src} alt="" loading="lazy" width="1280" height="800" class:top={work.image.fit === FIT.top} />
  </a>
  <div class="body">
    <p class="eyebrow">{KIND_LABEL[work.kind][lang]}</p>
    <h3><a href={href(lang, `${PATH.work}/${work.id}`)}>{work.title}</a></h3>
    <p class="sum">{work.summary[lang]}</p>
    <ul class="tags">{#each work.stack as t (t)}<li>{t}</li>{/each}</ul>
    <span class="more">{UI.readCase[lang]} <Icon name="arrow" size={18} /></span>
  </div>
</article>

<style>
  .card { position: relative; display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); transition: transform 0.2s, border-color 0.2s; }
  .card:hover { transform: translateY(-3px); border-color: var(--brand); }
  .media img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: center; border-bottom: 1px solid var(--line); }
  .media img.top { object-position: top; }
  .body { display: flex; flex-direction: column; gap: 0.7rem; padding: 1.4rem 1.5rem 1.5rem; flex: 1; }
  h3 { font-size: 1.35rem; font-weight: 700; }
  h3 a { text-decoration: none; }
  h3 a::after { content: ''; position: absolute; inset: 0; }
  .sum { color: var(--muted); }
  .more { margin-top: auto; padding-top: 0.5rem; display: inline-flex; align-items: center; gap: 0.4rem; color: var(--brand); font-weight: 700; font-size: 0.95rem; }
</style>
