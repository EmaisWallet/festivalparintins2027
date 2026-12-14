# Experiences do Francês

Site-apresentação comercial das experiências de Alexis de Vaulx, o Francês. A entrada é um hub com os eventos em destaque; cada evento tem a sua página, e todos os botões levam ao WhatsApp do Francês. Sem preços.

Páginas:

- `/`: hub. Vitrine com os eventos em destaque (o painel abre no hover e toca vídeo ou fotos), portfólio completo, o Francês e contato
- `/parintins`: Camarote do Francês no Festival de Parintins 2027 (festival, camarotes azul e vermelho, anfitrião, jornada, Kwati, empresas, memória, contato)
- `/parintins/bois`: Caprichoso e Garantido, com o quiz "Qual boi é você?" (`/bois` redireciona para cá)
- `/global-hospitality`: camarote Global Hospitality no Carnaval do Rio 2027, setor 9 da Sapucaí
- `/feijoada`: Feijoia 2028, a Feijoada do Francês (18 de fevereiro de 2028, só no portfólio completo)
- `/creditos`: créditos e licenças das fotos do Wikimedia Commons

## Incluir um evento novo

1. Adicione o evento em `src/data/experiencias.ts`. Com `destaque: true` ele entra na vitrine (recomendado até 4); sem destaque, vai para o "Portfólio completo". Com `status: 'em-breve'` o cartão aparece sem link.
2. Crie a página em `src/pages/<slug>/index.astro`, usando `<Base marca="...">`.
3. Inclua as origens de WhatsApp do evento em `src/config/site.ts`.

Vídeo da vitrine: campo `video` (mp4 mudo, curto, de preferência horizontal e 1080p). Sem vídeo, as fotos de `sequencia` se alternam.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve dist/ localmente
```

## Configurar

Tudo o que muda com frequência fica em `src/config/site.ts`:

- `WHATSAPP_NUMBER`: número do Francês com DDI e DDD, só dígitos (hoje: `5521981254099`). Com o placeholder `55XXXXXXXXXXX`, os botões mostram um aviso em vez de abrir o WhatsApp.
- `WHATSAPP_TEMPLATE`, `WHATSAPP_EVENTOS` e `WHATSAPP_ORIGENS`: mensagem pré-preenchida, o evento e o interesse de cada botão. A mensagem leva uma referência da seção de origem, por exemplo `(ref: gh-marcas)`.
- `EDICAO_TEXTO`: data mostrada no site. Hoje: 25, 26 e 27 de junho de 2027 (fonte g1).

Em `astro.config.mjs`, troque `site` pelo domínio final quando ele existir.

## Link por vendedor

Cada executivo pode compartilhar o site com `?v=nome`, por exemplo `https://dominio/?v=ana`. O nome fica guardado durante a visita e entra na mensagem do WhatsApp como `Indicação: ana`.

## Métricas

Cada clique em WhatsApp envia o evento `whatsapp_click` (com `origem`) para `window.dataLayer` e o evento `WhatsApp` para o Plausible, se algum dos dois estiver instalado. Nenhuma ferramenta de métricas vem instalada.

## Conteúdo e fontes

- Números e fatos do Festival têm fonte numerada no rodapé (`src/data/fontes.ts`). Não adicione número sem fonte.
- Fotos do Festival: Wikimedia Commons, carregadas direto do `upload.wikimedia.org` (`src/data/imagens.ts`), com créditos em `/creditos`.
- Fotos do camarote, da Kwati, vídeos e logo: `public/media/`. As fotos do camarote são recortes de baixa resolução do deck antigo e devem ser trocadas pelos originais.
- Global Hospitality: textos, citações, depoimentos, logo e fotos vêm da apresentação "Global Hospitality 2027" (PDF). As fotos são recortes do PDF comprimido e devem ser trocadas pelos originais. Fonte da marca: Montserrat, a mesma da apresentação. Para ligar o after movie, preencha `AFTER_MOVIE` na página.
- O site não mostra preços, nem do camarote, nem da hospedagem.
- A página está com `noindex`, porque é compartilhada só por link.

## Idiomas (PT · EN · FR · 中文)

O site é escrito em português. O seletor do cabeçalho mostra só a bandeira do idioma ativo; ao
clicar, abre a lista com os outros (inglês, francês e chinês simplificado; hindi só na página
Índia-Brasil). A troca é feita na própria página, sem recarregar (`src/scripts/idioma.ts`; a lista
abre e fecha em `src/scripts/seletor-idioma.ts`). As traduções ficam em `src/i18n/textos.json`, uma
entrada por texto: `{ "pt": "...", "en": "...", "fr": "...", "zh": "..." }`.
Quando o texto tem marcação no meio (ex.: `<em>`), a tradução é uma lista com um trecho por pedaço.

- Link já no idioma: `?lang=en`, `?lang=fr` ou `?lang=zh` (a escolha também fica salva no navegador).
- Chinês (`zh-CN`, simplificado): títulos em Noto Serif SC, texto na fonte do sistema (PingFang SC /
  Microsoft YaHei), sem itálico e com os títulos um pouco menores (regras no fim de `global.css`).
  Em chinês e hindi, a mensagem do WhatsApp sai em inglês, para o Francês ler.
- Mudou ou criou texto? Rode `npm run build && npm run i18n:verificar` para listar o que ficou sem tradução.
- Para não traduzir um elemento (nome próprio, por exemplo), use o atributo `data-i18n-nao`.
