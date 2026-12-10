<script lang="ts">
  /**
   * Le logo : un W en deux jambages, les deux familles du studio. Le blanc, plein, pour le logiciel ;
   * le cyan, terminé par une pastille de circuit imprimé, pour le matériel. Puis le nom.
   */
  let { mark = false, size = 34 }: { mark?: boolean; size?: number } = $props();
  const gid = $props.id();
</script>

<span class="logo">
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <defs>
      <linearGradient id="{gid}-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5463ff" /><stop offset="1" stop-color="#2f3bdb" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="11" fill="url(#{gid}-g)" />
    <path d="M8.5 11 L14 29 L20 16" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M20 16 L26 29 L31.5 13" fill="none" stroke="#4fd8ff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="31.5" cy="11.5" r="3.4" fill="#2f3bdb" stroke="#4fd8ff" stroke-width="2.2" />
  </svg>
  {#if !mark}<span class="word">winnza</span>{/if}
</span>

<style>
  .logo { display: inline-flex; align-items: center; gap: 0.65rem; }
  .word { font: 700 1.4rem/1 var(--display); letter-spacing: -0.035em; }
</style>
