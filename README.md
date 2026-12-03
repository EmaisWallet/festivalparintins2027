# Camarote do Francês · Festival de Parintins 2027

Site-apresentação comercial do Camarote do Francês em parceria com Amazon Best. Substitui o PDF de vendas e leva o interessado direto ao WhatsApp do Francês.

Páginas:

- `/`: apresentação completa (festival, camarotes azul e vermelho, anfitrião, jornada, Kwati, empresas, memória, contato)
- `/bois`: Caprichoso e Garantido, com o quiz "Qual boi é você?"
- `/creditos`: créditos e licenças das fotos do Wikimedia Commons

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve dist/ localmente
```

## Configurar

Tudo o que muda com frequência fica em `src/config/site.ts`:

- `WHATSAPP_NUMBER`: número do Francês com DDI e DDD, só dígitos (ex.: `5511999999999`). Enquanto for o placeholder `55XXXXXXXXXXX`, os botões mostram um aviso em vez de abrir o WhatsApp.
- `WHATSAPP_TEMPLATE` e `WHATSAPP_ORIGENS`: mensagem pré-preenchida e o interesse de cada botão. A mensagem leva uma referência da seção de origem, por exemplo `(ref: camarote-azul)`.
- `EDICAO_TEXTO`: data mostrada no site. Hoje está só "Junho de 2027" porque as datas exatas ainda não foram confirmadas.

Em `astro.config.mjs`, troque `site` pelo domínio final quando ele existir.

## Link por vendedor

Cada executivo pode compartilhar o site com `?v=nome`, por exemplo `https://dominio/?v=ana`. O nome fica guardado durante a visita e entra na mensagem do WhatsApp como `Indicação: ana`.

## Métricas

Cada clique em WhatsApp envia o evento `whatsapp_click` (com `origem`) para `window.dataLayer` e o evento `WhatsApp` para o Plausible, se algum dos dois estiver instalado. Nenhuma ferramenta de métricas vem instalada.

## Conteúdo e fontes

- Números e fatos do Festival têm fonte numerada no rodapé (`src/data/fontes.ts`). Não adicione número sem fonte.
- Fotos do Festival: Wikimedia Commons, carregadas direto do `upload.wikimedia.org` (`src/data/imagens.ts`), com créditos em `/creditos`.
- Fotos do camarote, da Kwati, vídeos e logo: `public/media/`. As fotos do camarote são recortes de baixa resolução do deck antigo e devem ser trocadas pelos originais.
- O site não mostra preços, nem do camarote, nem da hospedagem.
- A página está com `noindex`, porque é compartilhada só por link.
