import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

const previewBaseUrl = process.env.SANITY_STUDIO_PREVIEW_URL || process.env.URL || process.env.DEPLOY_PRIME_URL || 'http://localhost:4321';
const studioUrl = new URL('/admin', previewBaseUrl).toString();

export default defineConfig({
  output: 'static',
  vite: {
    build: { assetsInlineLimit: 0 },
    define: {
      'import.meta.env.PUBLIC_STUDIO_PREVIEW_URL': JSON.stringify(previewBaseUrl),
    },
  },
  adapter: process.env.NODE_ENV === 'development' ? undefined : netlify(),
  integrations: [
    sanity({
      projectId: 'xor15bts',
      dataset: 'production',
      apiVersion: '2026-03-01',
      useCdn: false,
      studioBasePath: '/admin',
      stega: { studioUrl },
    }),
    react(),
  ],
});
