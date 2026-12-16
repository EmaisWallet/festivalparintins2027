import { defineConfig } from 'astro/config';

// Domínio próprio no ar desde 16/12/2026 (a raiz sem www redireciona para o www).
export default defineConfig({
  site: 'https://www.experiencesdofrances.com.br',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
  // A página de Parintins saiu da raiz quando o site virou o hub de experiências.
  redirects: {
    '/bois': '/parintins/bois',
  },
});
