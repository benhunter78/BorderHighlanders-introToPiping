import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Deployed at https://bhunter-uidaho.github.io/BorderHighlanders-introToPiping/
export default defineConfig({
  site: 'https://bhunter-uidaho.github.io',
  base: '/BorderHighlanders-introToPiping',
  trailingSlash: 'ignore',
  integrations: [tailwind({ applyBaseStyles: false })],
});
