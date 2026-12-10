# Rio Open 2027 (guardado, fora do site)

Página pronta em 10/12/2026 (números, história, vídeo oficial, confirmados, PT/EN/FR), mas o Francês
pediu para deixar o Rio Open fora do site. O Astro não publica pastas que começam com `_`.
A seção de hospitalidade ainda tem os entregáveis "A confirmar" (array `HOSPITALIDADE` na página).

## Para publicar

1. Renomeie esta pasta de `_rio-open` para `rio-open` e preencha `HOSPITALIDADE`.
2. Em `src/data/experiencias.ts`, mova o item de `EXPERIENCIAS_ARQUIVADAS` de volta para `EXPERIENCIAS`.
3. Em `src/pages/creditos.astro`, volte a listar `listaRioOpen` (src/data/imagens-rio-open.ts) e cite o Rio no texto.
4. Devolva `/rio-open/` à lista de páginas em `scripts/i18n-verificar.mjs` e rode `npm run i18n:verificar`.

Continuam no projeto: estilos (`src/styles/rio-open.css`), fotos (`public/media/rio-open/`), cabeçalho
no `Base.astro` (marca `rio-open`), CTAs do WhatsApp (`src/config/site.ts`) e traduções (`src/i18n/textos.json`).
