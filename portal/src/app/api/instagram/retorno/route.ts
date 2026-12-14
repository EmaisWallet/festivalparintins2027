import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { decifrar } from "@/lib/cripto";
import { trocarCodigo, urlBase } from "@/lib/instagram";
import { updateWorkspace } from "@/lib/store";

export const dynamic = "force-dynamic";
const ESTADO = "bastidor_ig_estado";

// O Instagram devolve a pessoa aqui com um código de uso único (vale 1 hora).
export async function GET(req: NextRequest) {
  const jar = await cookies();
  const bruto = jar.get(ESTADO)?.value;
  jar.delete({ name: ESTADO, path: "/api/instagram" });
  let estado: { ws: string; nonce: string; por: string; exp: number } | null = null;
  try { estado = bruto ? JSON.parse(decifrar(bruto)) : null; } catch { estado = null; }
  const p = req.nextUrl.searchParams;
  const state = p.get("state") ?? "";
  if (!estado || estado.exp < Date.now() || state.replace(/#_$/, "") !== estado.nonce)
    return NextResponse.redirect(new URL("/?ig=expirou", urlBase()));

  const volta = new URL(`/w/${estado.ws}/configuracoes`, urlBase());
  const code = (p.get("code") ?? "").replace(/#_$/, "");
  if (!code) { volta.searchParams.set("ig", p.get("error") === "access_denied" ? "cancelado" : "erro"); return NextResponse.redirect(volta); }
  try {
    const conta = await trocarCodigo(code);
    await updateWorkspace(estado.ws, (w) => {
      w.integracoes ??= {};
      const lista = (w.integracoes.instagram ??= []);
      const atual = lista.find((c) => c.igUserId === conta.igUserId);
      const dados = { ...conta, conectadaEm: new Date().toISOString(), conectadaPor: estado!.por };
      if (atual) Object.assign(atual, dados);
      else {
        // Publica pela conta da marca (perfil "marca" do cliente); a pessoal entra como collab.
        const ehMarca = w.perfis.some((x) => x.rede === "instagram" && x.tipo === "marca" && x.handle.replace(/^@/, "").toLowerCase() === conta.username.toLowerCase());
        if (ehMarca) lista.forEach((c) => (c.publicadora = false));
        lista.push({ ...dados, publicadora: ehMarca || !lista.some((c) => c.publicadora) });
      }
    });
    volta.searchParams.set("ig", "ok");
  } catch (e) {
    console.error("instagram retorno", e);
    volta.searchParams.set("ig", "erro");
  }
  return NextResponse.redirect(volta);
}
