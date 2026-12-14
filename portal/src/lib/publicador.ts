import "server-only";
import { getWorkspace, listWorkspaces, updateWorkspace } from "./store";
import { metricasDoPost, podePublicarPelaApi, publicar, renovarSePreciso, seguidores, ErroInstagram } from "./instagram";
import type { ContaInstagram, Peca, Workspace } from "./types";

// Fila de publicação. Roda a cada poucos minutos (agendador do banco chamando /api/publicar/tick)
// e também quando alguém clica "Publicar agora". Cada passo é seguro para rodar duas vezes:
// a peça é "reservada" (estado publicando) dentro da trava do banco antes de ir ao Instagram.
const MAX_TENTATIVAS = 3;
const H = 3600000;

export const COLLAB_PADRAO = ["alexisdevaulx"]; // regra: todo post sai em collab com o perfil do Alexis

export const contaPublicadora = (ws: Workspace) =>
  ws.integracoes?.instagram?.find((c) => c.publicadora) ?? ws.integracoes?.instagram?.[0];

const vencida = (p: Peca, agora: number) =>
  p.status === "agendada" && !!p.agendadaPara && Date.parse(p.agendadaPara) <= agora &&
  (!p.publicacao || (p.publicacao.estado === "erro" && (p.publicacao.tentativas ?? 0) < MAX_TENTATIVAS &&
    Date.now() - Date.parse(p.publicacao.em ?? "0") > 10 * 60000));

const msg = (e: unknown) => (e instanceof ErroInstagram || e instanceof Error ? e.message : String(e)).slice(0, 300);

// Reserva a peça para publicar. Devolve false se outra execução já pegou.
async function reservar(slug: string, id: string, forcar = false) {
  let ok = false;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || p.publicacao?.estado === "publicando" || p.publicacao?.estado === "publicada") return;
    if (!forcar && !vencida(p, Date.now())) return;
    p.publicacao = { estado: "publicando", em: new Date().toISOString(), tentativas: (p.publicacao?.tentativas ?? 0) + 1 };
    ok = true;
  });
  return ok;
}

export async function publicarPeca(slug: string, id: string, forcar = false) {
  const ws = await getWorkspace(slug);
  const conta = contaPublicadora(ws);
  const p = ws.pecas.find((x) => x.id === id);
  if (!p) return { ok: false, erro: "Peça não encontrada." };
  if (!conta) return { ok: false, erro: "Nenhuma conta do Instagram conectada." };
  const bloqueio = podePublicarPelaApi(p);
  if (bloqueio) return { ok: false, erro: bloqueio };
  if (!(await reservar(slug, id, forcar))) return { ok: false, erro: "A peça já está sendo publicada ou já foi." };
  try {
    const r = await publicar(conta, p, p.collab?.length ? p.collab : COLLAB_PADRAO);
    await updateWorkspace(slug, (w) => {
      const x = w.pecas.find((y) => y.id === id);
      if (!x) return;
      x.status = "publicada";
      x.publicacao = { ...x.publicacao, estado: "publicada", conta: `@${conta.username}`, mediaId: r.mediaId, link: r.link, em: new Date().toISOString(), erro: undefined };
      x.historico.push({ em: new Date().toISOString(), por: "Bastidor", acao: "Publicada no Instagram", nota: r.link });
    });
    return { ok: true, link: r.link };
  } catch (e) {
    await updateWorkspace(slug, (w) => {
      const x = w.pecas.find((y) => y.id === id);
      if (!x) return;
      x.publicacao = { ...x.publicacao, estado: "erro", erro: msg(e), em: new Date().toISOString() };
      x.historico.push({ em: new Date().toISOString(), por: "Bastidor", acao: "Erro ao publicar", nota: msg(e) });
    });
    return { ok: false, erro: msg(e) };
  }
}

// Uma volta da fila: renova tokens, publica o que venceu, lê métricas e seguidores.
export async function rodarFila() {
  const relatorio: string[] = [];
  for (const { slug } of await listWorkspaces()) {
    let ws = await getWorkspace(slug);
    const contas = ws.integracoes?.instagram ?? [];
    if (!contas.length) continue;

    // 1) Tokens: renova os que vencem em menos de 15 dias.
    for (const c of contas) {
      try {
        const novo = await renovarSePreciso(c);
        if (novo) {
          await updateWorkspace(slug, (w) => { const x = w.integracoes?.instagram?.find((y) => y.igUserId === c.igUserId); if (x) Object.assign(x, novo); });
          relatorio.push(`${slug}: token de @${c.username} renovado`);
        }
      } catch (e) { relatorio.push(`${slug}: falha ao renovar @${c.username}: ${msg(e)}`); }
    }
    ws = await getWorkspace(slug);

    // 2) Publicações vencidas, uma por vez.
    for (const p of ws.pecas.filter((x) => vencida(x, Date.now()))) {
      const r = await publicarPeca(slug, p.id);
      relatorio.push(`${slug}/${p.id}: ${r.ok ? "publicada" : `erro: ${r.erro}`}`);
    }

    // Peça presa em "publicando" há mais de 15 min: não tenta de novo sozinho (pode ter saído); avisa.
    await updateWorkspace(slug, (w) => {
      for (const x of w.pecas)
        if (x.publicacao?.estado === "publicando" && Date.now() - Date.parse(x.publicacao.em ?? "0") > 15 * 60000)
          x.publicacao = { ...x.publicacao, estado: "erro", erro: "A publicação não confirmou. Confira no Instagram antes de tentar de novo.", tentativas: MAX_TENTATIVAS };
    });

    ws = await getWorkspace(slug);
    const conta = contaPublicadora(ws);
    if (!conta) continue;

    // 3) Métricas dos posts dos últimos 30 dias, no máximo a cada 6 horas.
    const atualizar = ws.pecas.filter((x) => x.publicacao?.estado === "publicada" && x.publicacao.mediaId &&
      Date.now() - Date.parse(x.publicacao.em ?? "0") < 30 * 24 * H &&
      Date.now() - Date.parse(x.publicacao.metricasEm ?? "0") > 6 * H);
    for (const p of atualizar) {
      const c = ws.integracoes?.instagram?.find((y) => `@${y.username}` === p.publicacao?.conta) ?? conta;
      try {
        const m = await metricasDoPost(c, p.publicacao!.mediaId!);
        const agora = new Date().toISOString();
        await updateWorkspace(slug, (w) => {
          const x = w.pecas.find((y) => y.id === p.id);
          if (!x || !x.publicacao) return;
          x.metricas = { ...m, fonte: "API do Instagram", em: agora };
          x.publicacao.metricasEm = agora;
        });
      } catch (e) { relatorio.push(`${slug}/${p.id}: métricas: ${msg(e)}`); }
    }

    // 4) Seguidores: uma medição por dia para cada conta conectada que tem perfil cadastrado.
    const hoje = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
    for (const c of ws.integracoes?.instagram ?? []) {
      const perfil = ws.perfis.find((p) => p.rede === "instagram" && p.handle.replace(/^@/, "").toLowerCase() === c.username.toLowerCase());
      if (!perfil || perfil.medicoes.some((m) => m.data === hoje)) continue;
      try {
        const s = await seguidores(c);
        if (typeof s.seguidores !== "number") continue;
        await updateWorkspace(slug, (w) => {
          const x = w.perfis.find((y) => y.id === perfil.id);
          if (!x || x.medicoes.some((m) => m.data === hoje)) return;
          x.medicoes.push({ data: hoje, seguidores: s.seguidores!, posts: s.posts, fonte: "API do Instagram" });
          x.medicoes.sort((a, b) => a.data.localeCompare(b.data));
        });
      } catch (e) { relatorio.push(`${slug}: seguidores de @${c.username}: ${msg(e)}`); }
    }
  }
  return relatorio;
}

export type { ContaInstagram };
