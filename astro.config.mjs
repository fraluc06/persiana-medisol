import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://persiana.medisol.it',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  image: {
    responsiveStyles: true,
  },
  integrations: [sitemap()],
});
