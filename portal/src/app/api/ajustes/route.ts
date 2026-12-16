import { NextResponse, type NextRequest } from "next/server";
import { listWorkspaces, getWorkspace } from "@/lib/store";
import { ajustesDe, type SituacaoAjuste } from "@/lib/ajustes";

export const dynamic = "force-dynamic";

// Leitura dos ajustes pedidos, sem login, para os agentes do projeto.
// Exige a chave própria AJUSTES_API_KEY (variável de ambiente na Vercel, 12+ caracteres aleatórios),
// no cabeçalho "Authorization: Bearer <chave>" ou "x-bastidor-chave: <chave>".
// Só lê: não muda nada no Bastidor. Sem a variável configurada, fica desligado.
const enc = new TextEncoder();
async function igual(a: string, b: string) {
  // Compara os resumos SHA-256 em tempo constante (não vaza o tamanho nem o prefixo da chave).
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const ua = new Uint8Array(x), ub = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < ua.length; i++) d |= ua[i] ^ ub[i];
  return d === 0;
}

export async function GET(req: NextRequest) {
  const chave = process.env.AJUSTES_API_KEY ?? "";
  if (chave.length < 12) return NextResponse.json({ erro: "Leitura de ajustes desligada (AJUSTES_API_KEY ausente ou com menos de 12 caracteres)." }, { status: 503 });
  const auth = req.headers.get("authorization") ?? "";
  const enviada = auth.startsWith("Bearer ") ? auth.slice(7).trim() : (req.headers.get("x-bastidor-chave") ?? "").trim();
  if (!enviada || !(await igual(enviada, chave))) return NextResponse.json({ erro: "Não autorizado" }, { status: 401, headers: { "cache-control": "no-store" } });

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
