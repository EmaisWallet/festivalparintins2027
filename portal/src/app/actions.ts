"use server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { exigirSessao } from "@/lib/auth-server";
import { getWorkspace, updateWorkspace, currentUser, podeAprovar, podeEditar } from "@/lib/store";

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
    if (!p) return;
    p.status = acao === "aprovada" ? "aprovada" : "ajustes";
    p.historico.push({ em: new Date().toISOString(), por: u.nome, acao: acao === "aprovada" ? "Aprovada" : "Ajuste pedido", nota: nota || undefined });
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
  await exigirSessao();
  (await cookies()).set("portal_user", s(fd.get("id")), { path: "/", sameSite: "lax" });
  revalidatePath("/", "layout");
}
