// Portfolio Winnza : SvelteKit rendu par le serveur (adaptateur node), comme le site satirique qu'il remplace.
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-node';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  server: { host: '0.0.0.0', port: 4323 },
});
