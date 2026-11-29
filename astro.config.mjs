import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://persiana.medisol.it',
  output: 'static',
  build: {
    format: 'directory',
  },
  image: {
    responsiveStyles: true,
  },
});
