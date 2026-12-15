import type { Peca, Workspace } from "./types";

// Agenda por fila: nenhuma peça nasce presa a uma data. Quando o Alexis aprova,
// ela ganha a próxima data livre do calendário (terça, quinta e sábado, às 19h, horário de Brasília).
export const DIAS_DE_POST = [2, 4, 6]; // ter, qui, sáb
export const HORARIO_PADRAO = "19:00";
const OCUPA = new Set(["aprovada", "agendada", "publicada"]);
const DIA = 86400000;

const agoraBrasilia = () => new Date(Date.now() - 3 * 3600000);

export function proximaDataLivre(ws: Workspace, peca: Pick<Peca, "id" | "rede">) {
  const ocupadas = new Set(
    ws.pecas.filter((p) => p.id !== peca.id && p.rede === peca.rede && OCUPA.has(p.status) && p.dataSugerida).map((p) => p.dataSugerida!),
  );
  // Hoje ainda vale se faltam pelo menos 2 horas para as 19h; senão, a partir de amanhã.
  const agora = agoraBrasilia();
  let d = Date.parse(`${agora.toISOString().slice(0, 10)}T12:00:00Z`) + (agora.getUTCHours() < 17 ? 0 : DIA);
  for (let i = 0; i < 400; i++, d += DIA) {
    const dt = new Date(d);
    const iso = dt.toISOString().slice(0, 10);
    if (DIAS_DE_POST.includes(dt.getUTCDay()) && !ocupadas.has(iso)) return iso;
  }
  return undefined;
}

// Peça ainda sem decisão não tem data (a data só existe depois da aprovação).
export const semData = (p: Peca) => p.status === "em-aprovacao" || p.status === "ajustes" || p.status === "rascunho";
