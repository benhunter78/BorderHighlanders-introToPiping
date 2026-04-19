import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Deployed at https://benhunter78.github.io/BorderHighlanders-introToPiping/
export default defineConfig({
  site: 'https://benhunter78.github.io',
  base: '/BorderHighlanders-introToPiping',
  trailingSlash: 'ignore',
  integrations: [tailwind({ applyBaseStyles: false })],
});
