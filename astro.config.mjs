import { defineConfig, envField, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import expressiveCode from 'astro-expressive-code';

import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

const SITE_URL = 'https://konstantinlaptev.pro';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  // sharp cannot run on Cloudflare, so images are optimised at build time.
  // This only applies to prerendered pages: all of them, the 404 included.
  adapter: cloudflare({ imageService: 'compile' }),
  // Keeps /projects as the address instead of redirecting to /projects/.
  build: { format: 'file' },
  trailingSlash: 'never',
  site: SITE_URL,
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: 'Inter',
        cssVariable: '--font-inter',
        fallbacks: ['sans-serif'],
        display: 'swap',
      },
    ],
  },
  env: {
    schema: {
      GTM_ID: envField.string({
        context: 'client',
        access: 'public',
        default: '',
      }),
      // Formspree form id (the part after /f/ in the endpoint URL).
      // Public by design — it is visible in the form's network request.
      FORMSPREE_FORM_ID: envField.string({
        context: 'client',
        access: 'public',
        default: '',
      }),
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    expressiveCode({
      themes: ['aurora-x'],
    }),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === SITE_URL + '/' || item.url === SITE_URL) {
          item.changefreq = 'daily';
          item.priority = 1.0;
          item.lastmod = new Date();
          return item;
        }

        if (/\/(contact|projects)\/?$/.test(item.url)) {
          item.changefreq = 'monthly';
          item.priority = 0.9;
          return item;
        }

        if (/\/resources\/?$/.test(item.url)) {
          item.changefreq = 'monthly';
          item.priority = 0.6;
          return item;
        }

        return item;
      },
    }),
  ],
});
