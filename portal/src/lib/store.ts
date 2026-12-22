import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import postgres from "postgres";
import { SEED } from "@/data/seed";
import { PAUTAS_SUBSTITUIDAS, PECAS_REMOVIDAS, REFEITAS_V3 } from "@/data/pecas-v3";
import { LEVAS_ARQUIVADAS, ARQUIVAMENTO, PAUTAS_SUBSTITUIDAS_V4, CORRIGIDAS_CHECAGEM } from "@/data/pecas-v4";
import { COOKIE, lerToken, loginLigado } from "./sessao";
import type { Store, Workspace, Usuario } from "./types";
import { semData, revisarAgenda } from "./agenda";
import { TROCAS_DE_FOTO, LAYOUT_PADRAO, LEGENDAS_DO_ALEXIS } from "@/data/revisao";
import { FOCO, noFoco } from "@/data/foco";
import { AJUSTES_APLICADOS } from "@/data/ajustes";
import { LANCAMENTO_REFEITA, LEGENDA_ALEXIS } from "@/data/pecas-lancamento";
import { PUBLICADAS_A_MAO } from "@/data/publicadas";

// Camada de dados.
// - Com DATABASE_URL (ou POSTGRES_URL, que a Vercel cria ao ligar um banco Neon/Supabase),
//   tudo fica num Postgres: aprovações, pautas e acessos passam a ser guardados de vez.
// - Sem banco, cai no arquivo JSON local (data/local/store.json). Na Vercel sem banco,
//   o arquivo vai para /tmp e some quando o servidor reinicia.
// O formato é o mesmo nos dois casos; as telas não sabem de onde vem o dado.
const URL_BANCO = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
const FILE = process.env.VERCEL
  ? path.join("/tmp", "bastidor", "store.json")
  : path.join(process.cwd(), "data", "local", "store.json");

export const armazenamento = () => (URL_BANCO ? "banco" : process.env.VERCEL ? "temporario" : "arquivo");

// Uma conexão por processo (serverless: poucas conexões, sem prepared statements por causa do pooler).
const g = globalThis as unknown as { __bastidorSql?: postgres.Sql };
function sql() {
  if (!g.__bastidorSql) {
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(URL_BANCO) || URL_BANCO.includes("host=/");
    g.__bastidorSql = postgres(URL_BANCO, { max: 3, prepare: false, idle_timeout: 20, ssl: local ? false : "require", onnotice: () => {} });
  }
  return g.__bastidorSql;
}

let tabelaPronta: Promise<unknown> | null = null;
const garantirTabela = () =>
  (tabelaPronta ??= sql()`create table if not exists bastidor_store (
    id int primary key,
    dados jsonb not null,
    atualizado_em timestamptz not null default now()
  )`.catch((e) => { tabelaPronta = null; throw e; }));

// Domínio próprio no ar (16/12/2026): troca os endereços antigos da Vercel pelo novo, só o endereço, nada mais do texto.
// Post já publicado não muda aqui (o Instagram não deixa editar por fora; a troca é feita à mão).
const DOMINIOS_ANTIGOS = /(?:https?:\/\/)?(?:experiencesdofrances|experienciasdofrances)\.vercel\.app/g;
const DOMINIO_NOVO = "experiencesdofrances.com.br";
function trocarDominio(texto: string) {
  return texto.replace(DOMINIOS_ANTIGOS, (m) => (m.startsWith("http") ? "https://www." + DOMINIO_NOVO : DOMINIO_NOVO));
}
function aplicarDominio(w: Workspace) {
  if (w.site) w.site = trocarDominio(w.site);
  for (const l of w.links ?? []) l.url = trocarDominio(l.url);
  for (const p of w.pecas) {
    if (p.status === "publicada" || !p.legenda) continue;
    const nova = trocarDominio(p.legenda);
    if (nova === p.legenda) continue;
    p.legenda = nova;
    p.historico.push({ em: "2026-12-16T18:30:00Z", por: "Agente de conteúdo", acao: "Endereço do site atualizado", nota: "Endereço antigo trocado por experiencesdofrances.com.br. O resto do texto ficou igual." });
  }
}

// Traz para os dados guardados o que entrou no seed depois (novas levas e peças), sem apagar decisões.
function mesclarSeed(store: Store): Store {
  for (const s of SEED.workspaces) {
    const w = store.workspaces.find((x) => x.slug === s.slug);
    if (!w) { store.workspaces.push(structuredClone(s)); continue; }
    w.levas ??= [];
    for (const l of s.levas) if (!w.levas.some((x) => x.id === l.id)) w.levas.push(l);
    for (const p of s.pecas) {
      const atual = w.pecas.find((x) => x.id === p.id);
      if (!atual) w.pecas.push(structuredClone(p));
      else {
        atual.leva ??= p.leva; atual.collab ??= p.collab; atual.producao ??= p.producao; atual.fotosBase ??= p.fotosBase;
        const refeita = REFEITAS_V3[p.id];
        if (refeita && !atual.creditos) Object.assign(atual, refeita); // lâminas refeitas: créditos, fotos e nota novos, uma vez
        // Post de lançamento refeito (16/12/2026): troca lâminas, legenda e título uma vez e volta para o topo da aprovação.
        if (p.id === LANCAMENTO_REFEITA.id && !atual.historico.some((h) => h.acao === LANCAMENTO_REFEITA.acao) && atual.status !== "publicada" && atual.status !== "agendada") {
          Object.assign(atual, { titulo: p.titulo, legenda: p.legenda, nota: p.nota, arquivos: p.arquivos, formatoDetalhe: p.formatoDetalhe, fotosBase: p.fotosBase, prioridade: p.prioridade, status: "em-aprovacao" });
          delete atual.dataSugerida;
          atual.historico.push(p.historico.find((h) => h.acao === LANCAMENTO_REFEITA.acao)!);
        }
        // Legenda escrita pelo Alexis (16/12/2026): aplica uma vez e devolve para a aprovação dele.
        if (p.id === LEGENDA_ALEXIS.id && !atual.historico.some((h) => h.acao === LEGENDA_ALEXIS.acao) && atual.status !== "publicada" && atual.status !== "agendada") {
          atual.legenda = LEGENDA_ALEXIS.legenda;
          atual.status = "em-aprovacao";
          delete atual.dataSugerida; delete atual.agendadaPara;
          atual.historico.push({ em: LEGENDA_ALEXIS.em, por: "Agente de conteúdo", acao: LEGENDA_ALEXIS.acao, nota: "Texto do Alexis, só com revisão de português e o endereço novo. Voltou para aprovação." });
        }
        if (CORRIGIDAS_CHECAGEM.includes(p.id) && semData(atual) && !atual.historico.some((h) => h.acao === "Fatos checados")) {
          atual.legenda = p.legenda; atual.fotosBase = p.fotosBase; atual.creditos = p.creditos;
          atual.historico.push({ em: "2026-12-15T14:30:00Z", por: "Agente de conteúdo", acao: "Fatos checados", nota: "Legenda e lâminas corrigidas na checagem de fatos (datas com as Campeãs e detalhes do desfile)." });
        }
      }
    }
    w.pecas = w.pecas.filter((x) => !PECAS_REMOVIDAS.includes(x.id));
    // Agenda por fila (15/12/2026): peça sem decisão não fica presa a uma data.
    for (const p of w.pecas) if (semData(p)) delete p.dataSugerida;
    // Levas superadas vão para o arquivo (não são apagadas). Uma vez só por peça; publicada ou agendada fica como está.
    for (const p of w.pecas) {
      if (!p.leva || !LEVAS_ARQUIVADAS.includes(p.leva) || p.status === "arquivada" || p.status === "publicada" || p.status === "agendada") continue;
      if (p.historico.some((h) => h.acao === "Arquivada")) continue;
      p.status = "arquivada";
      p.historico.push({ em: ARQUIVAMENTO.em, por: "Agente de conteúdo", acao: "Arquivada", nota: ARQUIVAMENTO.nota });
    }
    // Foco do trimestre (15/12/2026): o que não é Carnaval e ainda não foi ao ar fica congelado. Uma vez só por peça,
    // para quem descongelar depois não ver a peça voltar ao gelo.
    for (const p of w.pecas) {
      if (noFoco(p) || !["em-aprovacao", "ajustes", "rascunho", "aprovada"].includes(p.status)) continue;
      if (p.historico.some((h) => h.acao === "Congelada" || h.acao === "Descongelada")) continue;
      p.status = "congelada";
      delete p.dataSugerida;
      p.historico.push({ em: FOCO.em, por: "Agente de conteúdo", acao: "Congelada", nota: FOCO.nota });
    }
    // Ajustes do Alexis aplicados por código: liga a mudança ao pedido, uma vez só.
    for (const a of AJUSTES_APLICADOS) {
      const p = w.pecas.find((x) => x.id === a.pecaId);
      if (!p || !p.historico.some((h) => h.acao === "Ajuste pedido" && h.em === a.ref)) continue;
      if (p.historico.some((h) => h.acao === "Ajuste aplicado" && h.ref === a.ref)) continue;
      p.historico.push({ em: a.em, por: a.por, acao: "Ajuste aplicado", ref: a.ref, interpretacao: a.interpretacao, nota: a.versao });
    }
    // Fotos repetidas trocadas na revisão (uma vez só por troca; publicada não muda).
    for (const t of TROCAS_DE_FOTO) {
      const p = w.pecas.find((x) => x.id === t.id);
      if (!p || p.status === "publicada" || p.historico.some((h) => h.acao === "Fotos trocadas" && h.em === t.em)) continue;
      p.arquivos = structuredClone(t.arquivos); p.fotosBase = t.fotosBase; p.creditos = t.creditos;
      if (t.formato) p.formato = t.formato;
      if (t.formatoDetalhe) p.formatoDetalhe = t.formatoDetalhe;
      if (t.voltaParaAprovacao && (p.status === "ajustes" || p.status === "aprovada" || p.status === "agendada")) { p.status = "em-aprovacao"; delete p.dataSugerida; delete p.agendadaPara; }
      p.historico.push({ em: t.em, por: "Revisão diária", acao: "Fotos trocadas", nota: t.nota });
    }
    // Padrão do feed: lâminas refeitas na família da peça (só layout; status e texto ficam).
    for (const [id] of Object.entries(LAYOUT_PADRAO.familia)) {
      const p = w.pecas.find((x) => x.id === id);
      if (!p || p.status === "publicada" || p.historico.some((h) => h.acao === "Layout padronizado" && h.em === LAYOUT_PADRAO.em)) continue;
      // Não rebaixa a versão de lâminas refeitas depois (ex.: ?v=20261218b), senão o navegador mostra a imagem antiga do cache.
      p.arquivos = p.arquivos.map((a) => a.tipo === "imagem" && !((a.src.split("?v=")[1] || "") > LAYOUT_PADRAO.versao) ? { ...a, src: `${a.src.split("?")[0]}?v=${LAYOUT_PADRAO.versao}` } : a);
      p.historico.push({ em: LAYOUT_PADRAO.em, por: "Agente de conteúdo", acao: "Layout padronizado", nota: "Lâminas na mesma família do começo ao fim, para o feed alternar: foto inteira ou faixa branca embaixo. Texto e aprovação iguais." });
    }
    // Legendas do Alexis (pedido no painel de ajustes): aplica uma vez e devolve para a aprovação dele.
    for (const l of LEGENDAS_DO_ALEXIS) {
      const p = w.pecas.find((x) => x.id === l.id);
      if (!p || p.status === "publicada" || p.status === "agendada" || !p.historico.some((h) => h.acao === "Ajuste pedido" && h.em === l.ref)) continue;
      if (p.historico.some((h) => h.acao === "Legenda do Alexis aplicada" && h.ref === l.ref)) continue;
      p.legenda = l.legenda;
      p.status = "em-aprovacao";
      delete p.dataSugerida; delete p.agendadaPara;
      p.historico.push({ em: l.em, por: "Agente de conteúdo", acao: "Legenda do Alexis aplicada", ref: l.ref, nota: "Texto do Alexis, só com revisão de português e formatação de legenda. Voltou para aprovação." });
    }
    // Posts que foram ao ar à mão: marca uma vez como publicada (link, data, lâminas e legenda reais) e atualiza as métricas públicas.
    for (const pub of PUBLICADAS_A_MAO) {
      const p = w.pecas.find((x) => x.id === pub.id);
      if (!p) continue;
      if (p.status !== "publicada") {
        p.status = "publicada";
        delete p.agendadaPara;
        p.dataSugerida = new Date(Date.parse(pub.em) - 3 * 3600000).toISOString().slice(0, 10);
        p.publicacao = { estado: "publicada", conta: "à mão", link: pub.link, em: pub.em };
        if (pub.legenda) p.legenda = pub.legenda;
        if (pub.arquivos) { p.arquivos = pub.arquivos; p.formatoDetalhe = p.formato === "carrossel" ? `Carrossel · ${pub.arquivos.length} lâminas` : p.formatoDetalhe; }
        p.historico.push({ em: pub.em, por: "Leonardo", acao: "Publicada à mão no Instagram", nota: `${pub.nota} ${pub.link}` });
      }
      if (!p.metricas?.em || p.metricas.em < (pub.metricas.em ?? "")) p.metricas = pub.metricas;
    }
    w.pautas = w.pautas.filter((x) => !PAUTAS_SUBSTITUIDAS.includes(x.id) && !PAUTAS_SUBSTITUIDAS_V4.includes(x.id));
    for (const pa of s.pautas) {
      const atual = w.pautas.find((x) => x.id === pa.id);
      if (!atual) w.pautas.push(structuredClone(pa));
      // Pautas da leva 4 que esperavam foto ganham a peça quando ela fica pronta.
      else if (pa.id.startsWith("pv4-") && pa.pecaId && !atual.pecaId) { atual.pecaId = pa.pecaId; atual.titulo = pa.titulo; }
    }
    for (const u of s.usuarios) if (!w.usuarios.some((x) => x.id === u.id)) w.usuarios.push(structuredClone(u));
  }
  for (const w of store.workspaces) { aplicarDominio(w); revisarAgenda(w); }
  return store;
}

async function lerArquivo(): Promise<Store> {
  try {
    return mesclarSeed(JSON.parse(await fs.readFile(FILE, "utf8")) as Store);
  } catch {
    return mesclarSeed(structuredClone(SEED));
  }
}

async function gravarArquivo(store: Store) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2));
  await fs.rename(tmp, FILE);
}

async function read(): Promise<Store> {
  if (!URL_BANCO) return lerArquivo();
  await garantirTabela();
  const [linha] = await sql()<{ dados: Store }[]>`select dados from bastidor_store where id = 1`;
  return mesclarSeed(linha ? linha.dados : structuredClone(SEED));
}

// Toda escrita passa por aqui. No banco, a linha fica travada durante a mudança,
// então duas aprovações ao mesmo tempo não se atropelam.
async function mudar(fn: (store: Store) => void) {
  if (!URL_BANCO) {
    const store = await lerArquivo();
    fn(store);
    await gravarArquivo(store);
    return;
  }
  await garantirTabela();
  await sql().begin(async (tx) => {
    const [linha] = await tx<{ dados: Store }[]>`select dados from bastidor_store where id = 1 for update`;
    const store = mesclarSeed(linha ? linha.dados : structuredClone(SEED));
    fn(store);
    const json = tx.json(store as unknown as postgres.JSONValue);
    await tx`insert into bastidor_store (id, dados, atualizado_em) values (1, ${json}, now())
             on conflict (id) do update set dados = excluded.dados, atualizado_em = now()`;
  });
}

export async function listWorkspaces() {
  return (await read()).workspaces.map((w) => ({ slug: w.slug, nome: w.nome, cliente: w.cliente }));
}

export async function getWorkspace(slug: string): Promise<Workspace> {
  const ws = (await read()).workspaces.find((w) => w.slug === slug);
  if (!ws) notFound();
  return ws;
}

export async function updateWorkspace(slug: string, fn: (ws: Workspace) => void) {
  await mudar((store) => {
    const ws = store.workspaces.find((w) => w.slug === slug);
    if (!ws) throw new Error("workspace não encontrado");
    fn(ws);
  });
}

// Procura um acesso próprio (login + hash) em todos os clientes. Usado só no login.
export async function acharAcesso(login: string) {
  const alvo = login.trim().toLowerCase();
  for (const w of (await read()).workspaces)
    for (const u of w.usuarios)
      if (u.login && u.senhaHash && u.login.toLowerCase() === alvo) return { ws: w.slug, usuario: u };
  return null;
}

// Quem está usando:
// - login do administrador (variáveis ADMIN_*): age como o admin do cliente;
// - acesso próprio ("conta:<login>"): a pessoa cadastrada naquele cliente, com o papel dela;
// - local sem login: escolhe por cookie em Configurações, só para testar permissões.
export const ADMIN_SESSAO = "admin";
export async function sessaoAtual() {
  if (!loginLigado()) return null;
  return lerToken((await cookies()).get(COOKIE)?.value);
}

export async function currentUser(ws: Workspace): Promise<Usuario> {
  const s = await sessaoAtual();
  if (s) {
    if (s.u.startsWith("conta:")) {
      const login = s.u.slice(6).toLowerCase();
      const u = ws.usuarios.find((x) => x.login?.toLowerCase() === login && x.senhaHash);
      // Acesso removido, senha refeita depois deste login, ou cliente que não é dela.
      if (!u || (u.acessoCriadoEm && Date.parse(u.acessoCriadoEm) / 1000 > s.iat + 1)) redirect("/login?sem-acesso=1");
      return u;
    }
    return ws.usuarios.find((u) => u.papel === "admin") ?? { id: "admin", nome: "Administrador", papel: "admin", funcao: "Administração" };
  }
  const id = (await cookies()).get("portal_user")?.value;
  return ws.usuarios.find((u) => u.id === id) ?? ws.usuarios[0];
}

// Clientes que a sessão atual pode abrir (o admin vê todos; uma pessoa, só os dela).
export async function workspacesVisiveis() {
  const store = await read();
  const s = await sessaoAtual();
  const login = s?.u.startsWith("conta:") ? s.u.slice(6).toLowerCase() : null;
  return store.workspaces
    .filter((w) => !login || w.usuarios.some((u) => u.login?.toLowerCase() === login && u.senhaHash))
    .map((w) => ({ slug: w.slug, nome: w.nome, cliente: w.cliente }));
}

export const podeAprovar = (u: Usuario) => u.papel === "admin" || u.papel === "aprovador";
export const podeEditar = (u: Usuario) => u.papel !== "leitor";
export const ehAdmin = (u: Usuario) => u.papel === "admin";
