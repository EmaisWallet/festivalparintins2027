import { randomBytes } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { exigirSessao } from "@/lib/auth-server";
import { currentUser, ehAdmin, getWorkspace } from "@/lib/store";
import { cifrar } from "@/lib/cripto";
import { integracaoConfigurada, urlAutorizacao } from "@/lib/instagram";

export const dynamic = "force-dynamic";
const ESTADO = "bastidor_ig_estado";

// Leva o administrador ao Instagram para autorizar o Bastidor (login oficial da Meta, sem senha aqui).
export async function GET(req: NextRequest) {
  await exigirSessao();
  const slug = req.nextUrl.searchParams.get("ws") ?? "";
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const volta = new URL(`/w/${slug}/configuracoes`, req.nextUrl.origin);
  if (!ehAdmin(u)) return NextResponse.redirect(volta);
  if (!integracaoConfigurada()) { volta.searchParams.set("ig", "sem-app"); return NextResponse.redirect(volta); }
  const nonce = randomBytes(16).toString("base64url");
  // O retorno vem do instagram.com (outro site), então o cookie de sessão (SameSite=Strict) não chega lá.
  // Este cookie curto, cifrado, prova que foi o admin daqui que começou a conexão.
  (await cookies()).set(ESTADO, cifrar(JSON.stringify({ ws: slug, nonce, por: u.nome, exp: Date.now() + 10 * 60000 })), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/instagram", maxAge: 600,
  });
  return NextResponse.redirect(urlAutorizacao(nonce));
}
