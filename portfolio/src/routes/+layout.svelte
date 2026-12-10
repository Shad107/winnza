<script lang="ts">
  import '@fontsource-variable/sora';
  import '@fontsource-variable/manrope';
  import '@fontsource/ibm-plex-mono/500.css';
  import '@fontsource/ibm-plex-mono/600.css';
  import '../app.css';
  // Les deux polices du premier écran, préchargées : sans cela le titre change de taille à leur
  // arrivée (décalage de 0,16 mesuré par Lighthouse sur ordinateur, le 2026-12-10).
  import soraUrl from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2?url';
  import manropeUrl from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  let { data, children } = $props();
</script>

<svelte:head>
  <link rel="preload" href={soraUrl} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={manropeUrl} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<Header lang={data.lang} />
<main>{@render children()}</main>
<Footer lang={data.lang} />
