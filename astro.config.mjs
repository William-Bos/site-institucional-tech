// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Troque SITE_URL quando houver domínio próprio (Vercel > Settings > Environment Variables).
const site = process.env.SITE_URL ?? 'https://site-institucional-tech.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
