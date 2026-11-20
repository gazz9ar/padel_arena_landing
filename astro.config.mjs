// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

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
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', nl: 'nl', es: 'es' },
      },
      serialize(item) {
        // Match the canonical URLs: no trailing slash (except the site root).
        const strip = (href) => {
          const url = new URL(href);
          if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/$/, '');
          return url.href;
        };
        item.url = strip(item.url);
        if (item.links) item.links = item.links.map((l) => ({ ...l, url: strip(l.url) }));
        return item;
      },
    }),
  ],
});
