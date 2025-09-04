import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  build: {
    assets: 'assets'
  },
  integrations: [tailwind()]
});
