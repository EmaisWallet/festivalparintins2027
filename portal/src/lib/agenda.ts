import type { Peca, Pauta, Workspace } from "./types";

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

// Fora das vistas do dia a dia: levas superadas (arquivada) e temas fora do foco do trimestre (congelada).
export const guardada = (p: Pick<Peca, "status">) => p.status === "arquivada" || p.status === "congelada";

// O que o calendário mostra: as peças que já têm dia (aprovadas, agendadas ou publicadas) e as pautas ainda sem peça.
// Peça em aprovação não tem dia: ganha a próxima data livre quando for aprovada.
export function itensDoCalendario(ws: Workspace): Pauta[] {
  const comDia = ws.pecas
    .filter((p) => !guardada(p) && (p.status === "aprovada" || p.status === "agendada" || p.status === "publicada"))
    .map((p) => ({ p, d: p.publicacao?.em?.slice(0, 10) ?? p.agendadaPara?.slice(0, 10) ?? p.dataSugerida }))
    .filter((x): x is { p: Peca; d: string } => !!x.d)
    .map(({ p, d }) => ({ id: `peca-${p.id}`, data: d, rede: p.rede, titulo: p.titulo, pilar: p.pilar, pecaId: p.id, origem: "Fila de aprovação" }));
  return [...comDia, ...ws.pautas.filter((pa) => !pa.pecaId)];
}

// Peça com prioridade (menor primeiro) vem antes; sem prioridade, mantém a ordem de chegada.
export const porPrioridade = (a: Pick<Peca, "prioridade">, b: Pick<Peca, "prioridade">) =>
  (a.prioridade ?? Infinity) === (b.prioridade ?? Infinity) ? 0 : (a.prioridade ?? Infinity) < (b.prioridade ?? Infinity) ? -1 : 1;
