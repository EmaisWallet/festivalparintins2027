"use server";
import { createHash, timingSafeEqual } from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, DURACAO_S, criarToken, segredo } from "@/lib/sessao";
import { acharAcesso, listWorkspaces } from "@/lib/store";
import { conferirSenha } from "@/lib/senha";

// Limite de tentativas por IP: 5 erros em 15 minutos bloqueiam por 15 minutos.
const JANELA = 15 * 60 * 1000, MAX = 5;
const tentativas = new Map<string, { n: number; desde: number }>();

const hash = (s: string) => createHash("sha256").update(s, "utf8").digest();
const igual = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));
const destinoSeguro = (v: string) => (/^\/(?!\/)[^\s\\]*$/.test(v) && !v.startsWith("/login") ? v : "/");

export type Estado = { erro?: string };

export async function entrar(_: Estado, fd: FormData): Promise<Estado> {
  const usuario = String(fd.get("usuario") ?? "").trim();
  const senha = String(fd.get("senha") ?? "");
  const volta = destinoSeguro(String(fd.get("volta") ?? "/"));

  const U = process.env.ADMIN_USER ?? "";
  const P = process.env.ADMIN_PASSWORD ?? "";
  if (!U || P.length < 10 || !segredo()) return { erro: "Login ainda não configurado no servidor." };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "?";
  const agora = Date.now();
  const t = tentativas.get(ip);
  if (t && agora - t.desde < JANELA && t.n >= MAX) return { erro: "Muitas tentativas. Espere 15 minutos e tente de novo." };

  // 1) administrador (variáveis da Vercel); 2) acesso próprio criado em Configurações.
  let sessao: string | null = igual(usuario.toLowerCase(), U.toLowerCase()) && igual(senha, P) ? U : null;
  let destino: string | null = null;
  if (!sessao && usuario && senha) {
    const a = await acharAcesso(usuario);
    if (a && a.usuario.senhaHash && (await conferirSenha(senha, a.usuario.senhaHash))) {
      sessao = `conta:${a.usuario.login!.toLowerCase()}`;
      destino = `/w/${a.ws}`;
    }
  }
  if (!sessao) {
    const atual = t && agora - t.desde < JANELA ? t : { n: 0, desde: agora };
    atual.n++;
    tentativas.set(ip, atual);
    await new Promise((r) => setTimeout(r, 800));
    return { erro: "Usuário ou senha incorretos." };
  }
  tentativas.delete(ip);
  (await cookies()).set(COOKIE, await criarToken(sessao), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: DURACAO_S,
  });
  // "/" só redireciona de novo; vai direto ao primeiro cliente.
  redirect(volta === "/" ? destino ?? `/w/${(await listWorkspaces())[0].slug}` : volta);
}

export async function sair() {
  (await cookies()).delete(COOKIE);
  redirect("/login");
}
