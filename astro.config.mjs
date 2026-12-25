import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ryleak.github.io',
  base: process.env.SITE_BASE ?? '/',
  output: 'static',
  integrations: [preact()],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
