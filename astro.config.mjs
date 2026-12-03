import { defineConfig } from 'astro/config';

// Ajuste `site` quando o domínio for definido.
export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
});
