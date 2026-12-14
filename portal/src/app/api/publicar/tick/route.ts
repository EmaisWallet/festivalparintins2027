import { NextResponse, type NextRequest } from "next/server";
import { rodarFila } from "@/lib/publicador";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Chamado a cada poucos minutos pelo agendador (pg_cron do Supabase). Só faz o que já venceu,
// então chamar de novo não publica nada duas vezes. Com CRON_SECRET, exige a chave.
async function rodar(req: NextRequest) {
  const chave = process.env.CRON_SECRET;
  if (chave && req.headers.get("authorization") !== `Bearer ${chave}`) return new NextResponse("Não autorizado", { status: 401 });
  const relatorio = await rodarFila();
  return NextResponse.json({ ok: true, em: new Date().toISOString(), feitos: relatorio.length });
}
export const GET = rodar;
export const POST = rodar;
