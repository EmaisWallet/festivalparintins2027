import { NextResponse, type NextRequest } from "next/server";
import { listWorkspaces, getWorkspace } from "@/lib/store";
import { checarChave } from "@/lib/chave-api";
import { guardada } from "@/lib/agenda";
import { fotosRepetidas } from "@/lib/repetidas";

export const dynamic = "force-dynamic";

// Leitura das peças e pautas, sem login, para a revisão diária feita pelos agentes do projeto
// (datas, fotos repetidas, fila de aprovação, pautas aprovadas esperando arte).
// Mesma chave de /api/ajustes. Só lê. ?todas=1 inclui arquivadas e congeladas.
export async function GET(req: NextRequest) {
  const c = await checarChave(req);
  if (!c.ok) return NextResponse.json({ erro: c.erro }, { status: c.status, headers: { "cache-control": "no-store" } });
  const sp = req.nextUrl.searchParams;
  const todas = sp.get("todas") === "1";
  const slugs = sp.get("ws") ? [sp.get("ws")!] : (await listWorkspaces()).map((w) => w.slug);
  const saida = [];
  for (const slug of slugs) {
    const ws = await getWorkspace(slug).catch(() => null);
    if (!ws) continue;
    const pecas = ws.pecas.filter((p) => todas || !guardada(p));
    saida.push({
      workspace: ws.slug,
      pecas: pecas.map((p) => ({
        id: p.id, titulo: p.titulo, rede: p.rede, formato: p.formato, evento: p.evento, leva: p.leva, status: p.status,
        dataSugerida: p.dataSugerida, horario: p.horario, agendadaPara: p.agendadaPara, publicacao: p.publicacao,
        fotosBase: p.fotosBase ?? [], arquivos: p.arquivos.map((a) => a.src), legenda: p.legenda,
        ultimoEvento: p.historico.at(-1),
      })),
      repetidas: fotosRepetidas(ws.pecas),
      pautas: ws.pautas,
    });
  }
  return NextResponse.json({ geradoEm: new Date().toISOString(), workspaces: saida }, { headers: { "cache-control": "no-store" } });
}
