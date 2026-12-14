# Bastidor

Central de social media da Experiences do Francês: biblioteca com o histórico de todas as peças,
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

## Login e segurança

Tudo (páginas, ações, imagens, vídeos e PDFs) exige login. Só a tela `/login` fica aberta.

- Usuário e senha vêm de variáveis de ambiente (`ADMIN_USER`, `ADMIN_PASSWORD`); veja `.env.example`.
  A senha nunca fica no código nem no Git.
- Sessão de 12 horas num cookie `httpOnly`, `Secure` e `SameSite=Strict`, assinado com HMAC-SHA256.
- 5 senhas erradas em 15 minutos bloqueiam aquele IP por 15 minutos, e cada erro tem espera de 0,8 s.
- Em produção, sem senha configurada, nada abre (falha fechada).
- Cabeçalhos: CSP restrita, `X-Frame-Options: DENY`, HSTS, `noindex` (não aparece no Google).
- No computador, sem variáveis, o portal abre direto, como antes.
- Logins por pessoa: em Configurações, o admin cria o acesso de cada pessoa (usuário + senha provisória
  mostrada uma vez). Só o hash scrypt fica guardado. Cada pessoa só abre o cliente em que está cadastrada,
  com o papel dela (admin, aprovador, colaborador, leitor). Gerar senha nova ou remover o acesso derruba
  a sessão aberta da pessoa.

## No ar (Vercel)

Projeto separado do site, no mesmo repositório:

1. Vercel → Add New → Project → importar este repositório.
2. *Root Directory* = `portal` (o Framework fica Next.js sozinho).
3. Environment Variables: `ADMIN_USER` e `ADMIN_PASSWORD` (marcar como *Sensitive*).
4. Deploy.

### Banco de dados

Com `DATABASE_URL` (ou `POSTGRES_URL`) configurada, tudo o que se grava (aprovações, pautas, medições,
acessos) vai para um Postgres, numa tabela `bastidor_store` criada sozinha no primeiro uso. Sem banco,
na Vercel os dados vão para `/tmp` e se perdem quando o servidor reinicia (Configurações avisa).

Para ligar: Vercel → projeto `bastidor` → *Storage* → *Create Database* → Neon (plano grátis) →
conectar ao projeto. A Vercel cria a `DATABASE_URL` sozinha; depois, *Redeploy*. Supabase também serve:
basta colar a connection string (pooler) em `DATABASE_URL`.

## Instagram: publicar e medir

Pela API oficial da Meta (Instagram API com login do Instagram). Nenhuma senha passa pelo Bastidor.

1. Criar um app em developers.facebook.com (tipo Empresa), adicionar o produto Instagram e cadastrar
   o retorno `https://bastidor-gamma.vercel.app/api/instagram/retorno`. As duas contas precisam ser
   profissionais (Empresa ou Criador) e estar como testadoras do app enquanto ele estiver em desenvolvimento.
2. Na Vercel: `INSTAGRAM_APP_ID` e `INSTAGRAM_APP_SECRET` (Sensitive). Redeploy.
3. Configurações → Instagram → "Conectar conta do Instagram" (uma vez para cada conta).
   A conta com perfil "marca" publica; a pessoal entra como collab.
4. Agendador: o Supabase chama a fila a cada 5 minutos (SQL Editor, extensões pg_cron e pg_net):

   ```sql
   select cron.schedule('bastidor-fila', '*/5 * * * *',
     $$ select net.http_get(url := 'https://bastidor-gamma.vercel.app/api/publicar/tick', timeout_milliseconds := 60000) $$);
   ```

O que a fila faz: publica peças agendadas que venceram (foto ou carrossel em JPEG, com collab),
renova a autorização antes dos 60 dias, lê métricas dos posts dos últimos 30 dias (a cada 6 h) e
registra os seguidores uma vez por dia. Reels ainda saem à mão. A autorização é guardada cifrada com o
segredo do Bastidor: trocar `ADMIN_PASSWORD` (sem `AUTH_SECRET`) exige conectar as contas de novo.

## Próximos passos

2. Integrações: Metricool (agendar, publicar, métricas, concorrentes), Meta e LinkedIn Ads.
