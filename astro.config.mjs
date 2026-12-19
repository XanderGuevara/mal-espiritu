import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://mal-espiritu.alexguevara12715.workers.dev',
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
    sessionKVBindingName: 'CMS_KV',
    platformProxy: {
      enabled: true,
    },
  }),
  security: {
    checkOrigin: false,
  },
  integrations: [
    tailwind(),
  ],
});
