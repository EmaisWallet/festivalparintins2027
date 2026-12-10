import { defineConfig } from 'astro/config';

// Ajuste `site` quando o domínio for definido.
export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
  // A página de Parintins saiu da raiz quando o site virou o hub de experiências.
  redirects: {
    '/bois': '/parintins/bois',
    // Feijoia 2027 saiu do ar (página guardada em src/pages/_feijoada).
    '/feijoada': '/',
  },
});
