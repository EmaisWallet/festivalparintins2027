# Feijoia 2027 (arquivada)

A Feijoia 2027 (Feijoada do Francês, 23/01/2027, Hotel Nacional) saiu do site em 10/12/2026:
o evento não vai acontecer em 2027 por motivo de força maior. A página fica guardada aqui para
voltar em 2028 ou numa edição especial.

O Astro ignora pastas que começam com `_` dentro de `src/pages`, então esta página não é publicada.
O endereço /feijoada redireciona para a página inicial (astro.config.mjs).

O site exatamente como estava com a Feijoia no ar é o commit 4cc8339 do main.

## Para reativar

1. Renomeie esta pasta de `_feijoada` para `feijoada` e atualize datas, local e atrações.
2. Em `src/data/experiencias.ts`, mova o item de `EXPERIENCIAS_ARQUIVADAS` de volta para `EXPERIENCIAS`.
3. Tire o redirecionamento `/feijoada` de `astro.config.mjs`.
4. Devolva `/feijoada/` à lista de páginas em `scripts/i18n-verificar.mjs`.

O que continua no projeto e não precisa ser refeito: estilos (`src/styles/feijoada.css`), fotos
(`public/media/feijoada/`), cabeçalho no `Base.astro` (marca `feijoada`), CTAs do WhatsApp
(`src/config/site.ts`) e traduções (`src/i18n/textos.json`).
