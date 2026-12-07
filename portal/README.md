# Portal Social (nome provisório)

Central de social media das Experiências do Francês: biblioteca com o histórico de todas as peças,
calendário editorial, fluxo de criação e aprovação, painel de seguidores, mapeamento de mercado e
área de campanhas e anúncios. Feito para rodar local agora e ir ao ar depois com login para o
Francês, outros envolvidos e, se fizer sentido, outros clientes.

## Rodar no computador

Precisa do Node.js 20 ou mais novo (https://nodejs.org).

```bash
cd portal
npm install
npm run dev
```

Abra http://localhost:3100. As decisões, pautas e medições feitas no portal ficam em
`portal/data/local/store.json` (fora do Git). Para voltar ao estado inicial: `npm run reset-dados`.

## Onde está cada coisa

| Caminho | O que é |
| --- | --- |
| `src/config/app.ts` | Nome do portal (troque aqui) |
| `src/data/seed.ts` | Dados iniciais do cliente: peças, pautas, perfis, referências, campanhas |
| `src/lib/types.ts` | Modelo de dados (cliente → perfis, peças, pautas, pesquisas, campanhas, pessoas) |
| `src/lib/store.ts` | Camada de dados (hoje JSON local; amanhã banco) e sessão |
| `src/app/actions.ts` | Ações: aprovar/pedir ajuste, nova pauta, registrar medição, trocar usuário |
| `src/app/w/[ws]/…` | Telas, sempre dentro de um cliente (`/w/<cliente>/…`) |
| `public/midia/` | Peças (lâminas, Reels, PDFs) e banco de fotos |

## Regras de dados

- Nenhum número é inventado. Campo sem medição aparece vazio ("a medir", "—").
- Qualquer dado só para ilustrar o layout leva o selo **Ilustrativo**.

## Para ir ao ar (próxima fase)

1. Banco e login: Supabase (Postgres + login por e-mail). Cada tabela leva `workspace_id`, como no JSON.
2. Trocar `src/lib/store.ts` para ler e gravar no banco; as telas não mudam.
3. Deploy na Vercel como projeto separado do site, com *Root Directory* = `portal`.
4. Integrações: Metricool (agendar, publicar, métricas, concorrentes), Meta e LinkedIn Ads.
