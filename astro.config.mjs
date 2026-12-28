import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://jasapindahanjogja.my.id', integrations: [sitemap()] });
