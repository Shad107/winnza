<script lang="ts">
  import '@fontsource-variable/sora';
  import '@fontsource-variable/manrope';
  import '@fontsource/ibm-plex-mono/500.css';
  import '@fontsource/ibm-plex-mono/600.css';
  import '../app.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  let { data, children } = $props();
</script>

<Header lang={data.lang} />
<main>{@render children()}</main>
<Footer lang={data.lang} />
