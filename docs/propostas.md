# Vertical de propostas comerciais · Experiences do Francês

Cada empresa recebe uma proposta própria: uma página com link privado (`/propostas/<slug>`) que também vira PDF
(botão **Baixar PDF** ou Ctrl+P → Salvar como PDF, A4 deitado, uma seção por página).

## O fluxo

```
1. Briefing        → /propostas/briefing (Francês, Hélio ou o cliente preenche; sai um texto padronizado)
2. Conteúdo        → src/data/propostas/catalogo.ts (fatos, fotos, inclusos e jornada de cada evento)
3. Proposta        → src/data/propostas/clientes/<slug>.ts (o agente escreve só o que é do cliente)
4. Revisão         → status 'rascunho' mostra a faixa amarela; o Francês revisa no link de preview
5. Envio           → status 'enviada', link para o cliente pelo WhatsApp; PDF se ele pedir anexo
6. Pós-evento      → os itens de "Depois do evento" viram o relatório (vertical de marketing)
```

### 1. Briefing
O formulário em `/propostas/briefing` não guarda nada: gera um texto que começa com
`BRIEFING DE PROPOSTA · Experiences do Francês`. Copie e cole para o agente, ou envie pelo WhatsApp.

### 2. Conteúdo do evento (catálogo)
Tudo o que é sobre o **evento** vem do catálogo: datas, local, capacidade dos espaços, o que está incluído,
hospedagem, fotos e números com fonte. A proposta nunca reescreve esses fatos, então quando algo muda no evento
(cardápio, datas, capacidade), basta atualizar o catálogo.

Regras do catálogo:
- Só fatos confirmados pelo Francês/Leonardo ou por fonte pública (com a fonte no campo `fonte`).
- Evento novo: adicione uma entrada em `CATALOGO` e inclua o slug em `SlugEvento`.

### 3. A proposta
Copie `clientes/solaris-seguros-k7q2.ts` (o exemplo) e troque o conteúdo. O slug é `nome-do-cliente` + 4
caracteres aleatórios, para o link não ser adivinhável. A página é gerada sozinha no próximo deploy.

Modelos prontos (empresas fictícias), um por evento:
- Parintins: `clientes/solaris-seguros-k7q2.ts` (pacote completo, tema noite)
- Carnaval do Rio / Global Hospitality: `clientes/vertice-energia-r3m8.ts` (com ativações de marca, tema vinho)
- GP de Mônaco: `clientes/atlantica-investimentos-p9w4.ts` (tema riviera)

Estrutura da proposta (9 a 12 páginas, conforme hospedagem e ativações):

| # | Página | De onde vem |
|---|--------|-------------|
| 1 | Capa: título da ideia, cliente, validade | proposta |
| 2 | Carta do Francês, em primeira pessoa | proposta |
| 3 | O que entendemos: ocasião, público, datas, objetivos | briefing |
| 4 | A experiência: frase, espaços escolhidos, fotos, números com fonte | catálogo |
| 5 | Jornada do convidado, do convite à volta | proposta (ou jornada padrão do catálogo) |
| 6 | O que está incluído | catálogo |
| 7 | Hospedagem (opcional; sempre em Parintins) | catálogo |
| 8 | Ativações de marca (opcional, `incluir.ativacoes`; só Global por ora) | catálogo |
| 9 | Formatos: 1 a 3 opções, uma recomendada | proposta |
| 10 | Investimento: valor de cada formato ou "A definir", e o que define o valor | proposta |
| 9 | Depois do evento, próximos passos e condições | proposta |
| 10 | Contato com o WhatsApp do Francês | catálogo + config |

### 4 e 5. Revisão e envio
- `status: 'rascunho'` mostra uma faixa amarela no topo (nunca enviar assim).
- O botão de WhatsApp da proposta já leva o código e o nome do cliente na mensagem.
- `?v=nome` no link registra quem indicou, como no resto do site.
- As páginas têm `noindex`: não aparecem no Google, mas quem tiver o link abre.

## Prompt do agente de propostas

Cole isto no Claude junto com o briefing:

> Você é o agente de propostas da Experiences do Francês. Com o briefing abaixo, crie
> `src/data/propostas/clientes/<slug>.ts` seguindo `src/data/propostas/tipos.ts` e o exemplo
> `solaris-seguros-k7q2.ts`. Regras:
> 1. Fatos do evento só do `catalogo.ts`. Não invente números, serviços, capacidades ou preços.
> 2. Escreva em PT-BR, frases curtas, tom de anfitrião. Carta em primeira pessoa do Francês, 2 a 4 parágrafos,
>    citando o objetivo do cliente com as palavras do briefing.
> 3. Título da capa = a ideia da proposta em uma frase (não o nome do evento).
> 4. 1 a 3 formatos, um recomendado. Em Parintins só existe o pacote completo (ingresso + hospedagem):
>    um formato só, nunca camarote ou hospedagem avulsos. Não cite a Amazon Best; o camarote é do Francês.
>    Investimento só se o Francês tiver passado o valor; senão deixe `investimento` vazio (sai "A definir").
> 5. `status: 'rascunho'`. Liste no fim o que ficou em aberto para o Francês confirmar.
> 6. Rode `npm run build`, abra `/propostas/<slug>` e confira o PDF antes de abrir o PR.

## Pendências
- Política de preço nas propostas: mostrar valor ou "sob consulta"?
- Condições comerciais padrão (sinal, pagamento, cancelamento, passagens).
- Número do WhatsApp em `src/config/site.ts`.
