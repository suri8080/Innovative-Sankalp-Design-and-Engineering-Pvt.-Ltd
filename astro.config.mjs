import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://innovativesankalp.com.np',
  integrations: [sitemap()],
});
