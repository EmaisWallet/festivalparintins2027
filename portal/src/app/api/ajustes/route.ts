import { NextResponse, type NextRequest } from "next/server";
import { listWorkspaces, getWorkspace } from "@/lib/store";
import { ajustesDe, type SituacaoAjuste } from "@/lib/ajustes";
import { checarChave } from "@/lib/chave-api";

export const dynamic = "force-dynamic";

// Leitura dos ajustes pedidos, sem login, para os agentes do projeto.
// Exige a chave própria AJUSTES_API_KEY (ver src/lib/chave-api.ts). Só lê: não muda nada no Bastidor.
export async function GET(req: NextRequest) {
  const c = await checarChave(req);
  if (!c.ok) return NextResponse.json({ erro: c.erro }, { status: c.status, headers: { "cache-control": "no-store" } });

  const sp = req.nextUrl.searchParams;
  const situacao = sp.get("situacao") as SituacaoAjuste | null;
  const slugs = sp.get("ws") ? [sp.get("ws")!] : (await listWorkspaces()).map((w) => w.slug);
  const ajustes = [];
  for (const slug of slugs) {
    const ws = await getWorkspace(slug).catch(() => null);
    if (ws) ajustes.push(...ajustesDe(ws));
  }
  const lista = situacao ? ajustes.filter((a) => a.situacao === situacao) : ajustes;
  return NextResponse.json(
    {
      geradoEm: new Date().toISOString(),
      regra: "Pedido do Alexis: salvar, interpretar e aplicar o mais perto possível do que ele pediu (corrigindo só o português). A palavra final é dele. Para registrar um ajuste aplicado por código, use portal/src/data/ajustes.ts (ref = pedidoEm).",
      total: lista.length,
      pendentes: ajustes.filter((a) => a.situacao === "pendente").length,
      ajustes: lista,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
