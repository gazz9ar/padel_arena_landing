// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import islandModulepreload from './integrations/island-modulepreload.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://padelxarena.com',
  i18n: {
    locales: ['en', 'nl', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    // Allow build-time optimization of the GCS bucket originals into local AVIF/WebP.
    remotePatterns: [{ protocol: 'https', hostname: 'storage.googleapis.com' }],
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        // Match the canonical URLs: no trailing slash (except the site root).
        const url = new URL(item.url);
        if (url.pathname !== '/') {
          url.pathname = url.pathname.replace(/\/$/, '');
          item.url = url.href;
        }
        return item;
      },
    }),
    islandModulepreload(),
  ],
});
