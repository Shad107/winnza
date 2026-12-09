<script lang="ts">
  /**
   * Le logo : un W tracé comme une piste de circuit imprimé, cinq pastilles aux sommets (les nœuds),
   * puis le nom. Les couleurs suivent le thème par currentColor et le jeton --coral.
   */
  let { mark = false, size = 32 }: { mark?: boolean; size?: number } = $props();
</script>

<span class="logo">
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="9" fill="var(--brand)" />
    <polyline points="8,11 14,29 20,17 26,29 32,11" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
    {#each [[8, 11], [14, 29], [20, 17], [26, 29], [32, 11]] as [cx, cy], i (i)}
      <circle {cx} {cy} r="3.1" fill="var(--coral)" stroke="#fff" stroke-width="1.6" />
    {/each}
  </svg>
  {#if !mark}<span class="word">winnza</span>{/if}
</span>

<style>
  .logo { display: inline-flex; align-items: center; gap: 0.6rem; }
  .word { font: 700 1.35rem/1 var(--display); letter-spacing: -0.02em; }
</style>
