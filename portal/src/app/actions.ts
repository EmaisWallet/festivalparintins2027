"use server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { exigirSessao } from "@/lib/auth-server";
import { getWorkspace, updateWorkspace, currentUser, podeAprovar, podeEditar, ehAdmin, acharAcesso } from "@/lib/store";
import { loginLigado } from "@/lib/sessao";
import { gerarHash, senhaProvisoria } from "@/lib/senha";
import type { Papel } from "@/lib/types";
import { proximaDataLivre, HORARIO_PADRAO } from "@/lib/agenda";

const s = (v: FormDataEntryValue | null) => String(v ?? "").trim();

export async function decidirPeca(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), acao = s(fd.get("acao")), nota = s(fd.get("nota"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeAprovar(u)) return;
  if (acao === "ajustes" && !nota) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || p.status === "publicada" || p.publicacao?.estado === "publicando") return;
    if (acao === "aprovada" && p.status === "agendada") return; // já aprovada e na fila
    if (acao !== "aprovada") delete p.agendadaPara; // ajuste tira da fila de publicação
    p.status = acao === "aprovada" ? "aprovada" : "ajustes";
    let quando: string | undefined;
    if (acao === "aprovada") {
      // Aprovou: entra na próxima data livre (ter/qui/sáb, 19h).
      const d = proximaDataLivre(w, p);
      if (d) { p.dataSugerida = d; p.horario = HORARIO_PADRAO; quando = `Entra em ${d.slice(8, 10)}/${d.slice(5, 7)}, às 19h.`; }
    } else delete p.dataSugerida;
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: acao === "aprovada" ? "Aprovada" : "Ajuste pedido", nota: [nota, quando].filter(Boolean).join("\n") || undefined });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function novaPauta(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws"));
  const ws = await getWorkspace(slug);
  if (!podeEditar(await currentUser(ws))) return;
  const titulo = s(fd.get("titulo"));
  if (!titulo) return;
  await updateWorkspace(slug, (w) => {
    w.pautas.push({
      id: `pa_${Date.now()}`,
      titulo,
      rede: s(fd.get("rede")) === "linkedin" ? "linkedin" : "instagram",
      data: s(fd.get("data")) || undefined,
      pilar: s(fd.get("pilar")) || undefined,
      origem: "Adicionada no portal",
    });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function registrarMedicao(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), perfil = s(fd.get("perfil"));
  const seguidores = Number(s(fd.get("seguidores")).replace(/\D/g, ""));
  const data = s(fd.get("data"));
  if (!seguidores || !/^\d{4}-\d{2}-\d{2}$/.test(data)) return;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeEditar(u)) return;
  await updateWorkspace(slug, (w) => {
    const p = w.perfis.find((x) => x.id === perfil);
    if (!p) return;
    p.medicoes = p.medicoes.filter((m) => m.data !== data);
    p.medicoes.push({ data, seguidores, fonte: s(fd.get("fonte")) || `Registro manual (${u.nome})` });
    p.medicoes.sort((a, b) => a.data.localeCompare(b.data));
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function alternarPendencia(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), i = Number(s(fd.get("i")));
  const ws = await getWorkspace(slug);
  if (!podeEditar(await currentUser(ws))) return;
  await updateWorkspace(slug, (w) => {
    if (w.pendencias[i]) w.pendencias[i].feito = !w.pendencias[i].feito;
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function trocarUsuario(fd: FormData) {
  // Só existe rodando local sem login: no ar, cada pessoa entra com o próprio acesso.
  if (loginLigado()) return;
  (await cookies()).set("portal_user", s(fd.get("id")), { path: "/", sameSite: "lax" });
  revalidatePath("/", "layout");
}

// Custo de produção de uma arte: só o que foi medido. Campo vazio continua "—".
export async function registrarProducao(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u)) return;
  const n = (k: string) => {
    const v = s(fd.get(k)).replace(/\./g, "").replace(",", ".");
    const x = Number(v);
    return v && Number.isFinite(x) && x >= 0 ? x : undefined;
  };
  const tokens = n("tokens"), minutos = n("minutos");
  const ferramenta = s(fd.get("ferramenta")).slice(0, 80) || undefined;
  const fonte = s(fd.get("fonte")).slice(0, 160) || undefined;
  if (tokens === undefined && minutos === undefined && !ferramenta) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p) return;
    p.producao = {
      tokens: tokens !== undefined ? Math.round(tokens) : p.producao?.tokens,
      minutos: minutos ?? p.producao?.minutos,
      ferramenta: ferramenta ?? p.producao?.ferramenta,
      fonte: fonte ?? p.producao?.fonte,
      registradoEm: new Date().toISOString(),
    };
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Produção registrada",
      nota: [tokens !== undefined && `${Math.round(tokens)} tokens`, minutos !== undefined && `${minutos} min`, ferramenta].filter(Boolean).join(" · ") });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// ---- Pessoas e acessos (só admin) ----
const PAPEIS: Papel[] = ["admin", "aprovador", "colaborador", "leitor"];

export async function adicionarPessoa(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return;
  const nome = s(fd.get("nome")).slice(0, 80), funcao = s(fd.get("funcao")).slice(0, 80);
  const papel = s(fd.get("papel")) as Papel;
  if (!nome || !PAPEIS.includes(papel)) return;
  await updateWorkspace(slug, (w) => {
    w.usuarios.push({ id: `u_${Date.now().toString(36)}`, nome, funcao: funcao || "—", papel });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function mudarPapel(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const papel = s(fd.get("papel")) as Papel;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u) || !PAPEIS.includes(papel) || id === u.id) return;
  await updateWorkspace(slug, (w) => {
    const x = w.usuarios.find((y) => y.id === id);
    if (x) x.papel = papel;
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export type EstadoAcesso = { erro?: string; senha?: string; login?: string; para?: string };

// Cria (ou refaz) o acesso de uma pessoa e devolve uma senha provisória, mostrada uma vez só ao admin.
export async function criarAcesso(_: EstadoAcesso, fd: FormData): Promise<EstadoAcesso> {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return { erro: "Só o admin cria acessos." };
  const pessoa = ws.usuarios.find((x) => x.id === id);
  if (!pessoa) return { erro: "Pessoa não encontrada." };
  const login = (pessoa.login ?? s(fd.get("login"))).toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(login)) return { erro: "Usuário: 3 a 40 letras minúsculas, números, ponto, hífen ou sublinhado." };
  if (login === (process.env.ADMIN_USER ?? "").toLowerCase()) return { erro: "Esse usuário é o do administrador." };
  const dono = await acharAcesso(login);
  if (dono && dono.usuario.id !== id) return { erro: "Esse usuário já está em uso." };
  const senha = senhaProvisoria();
  const senhaHash = await gerarHash(senha);
  await updateWorkspace(slug, (w) => {
    const x = w.usuarios.find((y) => y.id === id);
    if (!x) return;
    x.login = login; x.senhaHash = senhaHash; x.acessoCriadoEm = new Date().toISOString();
  });
  revalidatePath(`/w/${slug}/configuracoes`);
  return { senha, login, para: pessoa.nome };
}

export async function removerAcesso(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u) || id === u.id) return;
  await updateWorkspace(slug, (w) => {
    const x = w.usuarios.find((y) => y.id === id);
    if (x) { delete x.login; delete x.senhaHash; delete x.acessoCriadoEm; }
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// ---- Instagram: agenda e publicação pela API oficial ----
// Data e hora vêm no horário de Brasília (o formulário usa datetime-local).
export async function agendarPeca(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), quando = s(fd.get("quando"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeAprovar(u)) return;
  const d = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(quando) ? new Date(`${quando}:00-03:00`) : null;
  if (!d || Number.isNaN(d.getTime())) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || (p.status !== "aprovada" && p.status !== "agendada") || p.publicacao?.estado === "publicando" || p.publicacao?.estado === "publicada") return;
    p.status = "agendada";
    p.agendadaPara = d.toISOString();
    p.dataSugerida = quando.slice(0, 10);
    p.horario = quando.slice(11);
    if (p.publicacao?.estado === "erro") delete p.publicacao;
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Agendada", nota: `${quando.slice(8, 10)}/${quando.slice(5, 7)} às ${quando.slice(11)} (Brasília)` });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function desagendarPeca(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeAprovar(u)) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || p.status !== "agendada" || p.publicacao?.estado === "publicando") return;
    p.status = "aprovada";
    delete p.agendadaPara;
    if (p.publicacao?.estado === "erro") delete p.publicacao;
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Agendamento cancelado" });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export type EstadoPublicar = { erro?: string; link?: string; ok?: boolean };
export async function publicarAgora(_: EstadoPublicar, fd: FormData): Promise<EstadoPublicar> {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u)) return { erro: "Só o admin publica na hora." };
  const p = ws.pecas.find((x) => x.id === id);
  if (!p || (p.status !== "aprovada" && p.status !== "agendada")) return { erro: "A peça precisa estar aprovada." };
  const { publicarPeca } = await import("@/lib/publicador");
  const r = await publicarPeca(slug, id, true);
  revalidatePath(`/w/${slug}`, "layout");
  return r.ok ? { ok: true, link: r.link } : { erro: r.erro };
}

export async function desconectarInstagram(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), ig = s(fd.get("ig"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return;
  await updateWorkspace(slug, (w) => {
    const l = w.integracoes?.instagram;
    if (!l) return;
    w.integracoes!.instagram = l.filter((c) => c.igUserId !== ig);
    if (!w.integracoes!.instagram.some((c) => c.publicadora) && w.integracoes!.instagram[0]) w.integracoes!.instagram[0].publicadora = true;
  });
  revalidatePath(`/w/${slug}`, "layout");
}

export async function definirPublicadora(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), ig = s(fd.get("ig"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return;
  await updateWorkspace(slug, (w) => {
    const l = w.integracoes?.instagram ?? [];
    if (!l.some((c) => c.igUserId === ig)) return;
    l.forEach((c) => (c.publicadora = c.igUserId === ig));
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// Lê métricas e seguidores agora (mesma rotina da fila; não publica nada fora da hora).
export async function sincronizarInstagram(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return;
  const { rodarFila } = await import("@/lib/publicador");
  await rodarFila();
  revalidatePath(`/w/${slug}`, "layout");
}

// Postagem feita à mão no app do Instagram: registra no Bastidor (com o link do post, se houver).
export async function marcarPublicada(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const bruto = s(fd.get("link"));
  const link = /^https:\/\/(www\.)?instagram\.com\/[\w\-/]+\/?(\?[^\s]*)?$/.test(bruto) ? bruto.split("?")[0] : undefined;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeAprovar(u)) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || p.status === "publicada" || p.publicacao?.estado === "publicando") return;
    p.status = "publicada";
    delete p.agendadaPara;
    p.publicacao = { estado: "publicada", conta: "à mão", link, em: new Date().toISOString() };
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Publicada à mão no Instagram", nota: link });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// O admin define uma senha escolhida para a pessoa (ela é digitada só no formulário e vira hash).
export async function definirSenha(_: EstadoAcesso, fd: FormData): Promise<EstadoAcesso> {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const senha = String(fd.get("senha") ?? ""), conf = String(fd.get("confirmacao") ?? "");
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws))) return { erro: "Só o admin define senhas." };
  const pessoa = ws.usuarios.find((x) => x.id === id);
  if (!pessoa?.login) return { erro: "Crie o acesso (usuário) primeiro." };
  if (senha.length < 8) return { erro: "A senha precisa de pelo menos 8 caracteres." };
  if (senha !== conf) return { erro: "As duas senhas não batem." };
  if (senha.toLowerCase() === pessoa.login.toLowerCase()) return { erro: "A senha não pode ser igual ao usuário." };
  const senhaHash = await gerarHash(senha);
  await updateWorkspace(slug, (w) => {
    const x = w.usuarios.find((y) => y.id === id);
    if (!x) return;
    x.senhaHash = senhaHash; x.acessoCriadoEm = new Date().toISOString();
  });
  revalidatePath(`/w/${slug}/configuracoes`);
  return { login: pessoa.login, para: pessoa.nome };
}

// Ajusta a legenda (ex.: atendendo um pedido de ajuste) e devolve a peça para aprovação.
export async function editarLegenda(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id"));
  const legenda = String(fd.get("legenda") ?? "").replace(/\r\n/g, "\n").trim().slice(0, 2200); // limite do Instagram
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeEditar(u) || !legenda) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || p.status === "publicada" || p.publicacao?.estado === "publicando" || p.legenda === legenda) return;
    p.legenda = legenda;
    if (p.status !== "rascunho") { p.status = "em-aprovacao"; delete p.agendadaPara; delete p.dataSugerida; }
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Legenda editada", nota: p.status === "em-aprovacao" ? "Voltou para aprovação." : undefined });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// Foco do trimestre: o admin tira uma peça do gelo (ela volta para a fila de aprovação) ou põe no gelo.
export async function congelarPeca(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), congelar = s(fd.get("congelar")) === "1";
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeEditar(u)) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p) return;
    if (congelar && ["em-aprovacao", "ajustes", "rascunho", "aprovada"].includes(p.status)) {
      p.status = "congelada"; delete p.dataSugerida;
      p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Congelada", nota: "Fora do foco do momento." });
    } else if (!congelar && p.status === "congelada") {
      p.status = "em-aprovacao";
      p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Descongelada", nota: "Voltou para a fila de aprovação." });
    }
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// Painel de ajustes (só admin): liga o que foi feito na peça ao pedido do Alexis.
// Regra do Bastidor: o pedido é aplicado o mais perto possível do que ele pediu; aqui só se registra
// como ele foi lido (interpretação) e o que mudou (versão aplicada). O texto do pedido nunca é alterado.
export async function registrarAjusteAplicado(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), ref = s(fd.get("ref"));
  const interpretacao = s(fd.get("interpretacao")).slice(0, 2000), versao = s(fd.get("versao")).slice(0, 4000);
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u) || !ref || !versao) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (!p || !p.historico.some((h) => h.acao === "Ajuste pedido" && h.em === ref)) return;
    p.historico = p.historico.filter((h) => !(h.acao === "Ajuste aplicado" && h.ref === ref)); // corrigir = substituir
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: "Ajuste aplicado", ref, interpretacao: interpretacao || undefined, nota: versao });
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// Volta um ajuste marcado como aplicado para pendente (marcação errada).
export async function reabrirAjuste(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), ref = s(fd.get("ref"));
  const ws = await getWorkspace(slug);
  if (!ehAdmin(await currentUser(ws)) || !ref) return;
  await updateWorkspace(slug, (w) => {
    const p = w.pecas.find((x) => x.id === id);
    if (p) p.historico = p.historico.filter((h) => !(h.acao === "Ajuste aplicado" && h.ref === ref));
  });
  revalidatePath(`/w/${slug}`, "layout");
}

// Pauta aprovada: entra na fila do agente de conteúdo, que produz a arte e manda a peça para aprovação.
export async function aprovarPauta(fd: FormData) {
  await exigirSessao();
  const slug = s(fd.get("ws")), id = s(fd.get("id")), desfazer = s(fd.get("desfazer")) === "1";
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!podeAprovar(u)) return;
  await updateWorkspace(slug, (w) => {
    const pa = w.pautas.find((x) => x.id === id);
    if (!pa || pa.pecaId) return;
    if (desfazer) { delete pa.aprovadaEm; delete pa.aprovadaPor; }
    else { pa.aprovadaEm = new Date().toISOString(); pa.aprovadaPor = u.nome; }
  });
  revalidatePath(`/w/${slug}`, "layout");
}
