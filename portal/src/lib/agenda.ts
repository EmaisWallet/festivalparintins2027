import type { Peca, Pauta, Workspace } from "./types";

// Agenda por fila: nenhuma peça nasce presa a uma data. Quando o Alexis aprova,
// ela ganha a próxima data livre do calendário (terça, quinta e sábado, às 19h, horário de Brasília).
export const DIAS_DE_POST = [2, 4, 6]; // ter, qui, sáb
export const HORARIO_PADRAO = "19:00";
const OCUPA = new Set(["aprovada", "agendada", "publicada"]);
const DIA = 86400000;

const agoraBrasilia = () => new Date(Date.now() - 3 * 3600000);

// Datas presas a pedido do Leonardo: o post de lançamento do site sai no sábado 19/12/2026.
export const DATAS_FIXAS: Record<string, string> = {
  "l6-lancamento-site": "2026-12-19",
  // Feliz 2027 (31/12/2026): só faz sentido na virada, nunca entra na fila do Carnaval.
  "feliz-2027-dourado": "2027-01-01", "feliz-2027-brinde": "2027-01-01", "feliz-2027-moldura": "2027-01-01", "feliz-2027-story": "2027-01-01",
};
// Fila em espera (Leonardo, 21/12/2026): nenhum post vai ao ar até o Alexis aprovar as versões com fotos dele
// (a capa que mais rende é a do Alexis com outras pessoas). Enquanto ativa, só ganha data quem foi aprovado depois de "desde";
// as aprovações antigas ficam sem data ("Em espera"). Para soltar a fila inteira, troque ativa para false.
export const FILA_EM_ESPERA = {
  ativa: true,
  desde: "2026-12-21T21:30:00Z",
  motivo: "Os próximos posts esperam o Alexis aprovar as versões com fotos dele.",
};
// Os posts do Francês recomeçam em 4/1/2027, na primeira semana de janeiro (Leonardo, 31/12/2026).
// Como 4/1 é segunda, o primeiro post da fila sai na terça, 5/1, às 19h.
export const INICIO_DA_FILA = "2027-01-04";

const hojeBrasilia = () => agoraBrasilia().toISOString().slice(0, 10);
// Primeiro dia que ainda serve: hoje, se faltam pelo menos 2 horas para as 19h; senão, amanhã.
function primeiroDiaUtil() {
  const agora = agoraBrasilia();
  const d = Date.parse(`${agora.toISOString().slice(0, 10)}T12:00:00Z`) + (agora.getUTCHours() < 17 ? 0 : DIA);
  return new Date(d).toISOString().slice(0, 10);
}
const ehDiaDePost = (iso: string) => DIAS_DE_POST.includes(new Date(`${iso}T12:00:00Z`).getUTCDay());

function proximoDiaLivre(desde: string, ocupadas: Set<string>) {
  let d = Date.parse(`${desde}T12:00:00Z`);
  for (let i = 0; i < 400; i++, d += DIA) {
    const iso = new Date(d).toISOString().slice(0, 10);
    if (ehDiaDePost(iso) && !ocupadas.has(iso)) return iso;
  }
  return undefined;
}

export const emEspera = (p: Pick<Peca, "status" | "historico" | "publicacao">) =>
  FILA_EM_ESPERA.ativa && (p.status === "aprovada" || p.status === "agendada") &&
  p.publicacao?.estado !== "publicando" && p.publicacao?.estado !== "publicada" &&
  !p.historico.some((h) => h.acao === "Aprovada" && h.em > FILA_EM_ESPERA.desde);

export function proximaDataLivre(ws: Workspace, peca: Pick<Peca, "id" | "rede">) {
  if (DATAS_FIXAS[peca.id]) return DATAS_FIXAS[peca.id];
  const ocupadas = new Set(
    ws.pecas.filter((p) => p.id !== peca.id && p.rede === peca.rede && OCUPA.has(p.status) && p.dataSugerida).map((p) => p.dataSugerida!),
  );
  const desde = [primeiroDiaUtil(), INICIO_DA_FILA].sort().pop()!;
  return proximoDiaLivre(desde, ocupadas);
}

// Revisão diária da agenda (roda sozinha toda vez que o Bastidor abre):
// - peça aprovada com data que já passou (e não foi publicada) vai para a próxima data livre;
// - duas peças no mesmo dia: a segunda vai para a próxima data livre;
// - a fila não tem buracos: data que vagou é ocupada pela próxima aprovada;
// - data fora de ter/qui/sáb ou antes do início da fila também é corrigida;
// - agendada cuja hora passou sem publicar volta para "aprovada" e entra na próxima data livre.
// A ordem entre as aprovadas é mantida (quem estava antes continua antes). Cada mudança fica no histórico.
export function revisarAgenda(ws: Workspace) {
  for (const p of ws.pecas) {
    if (!emEspera(p)) continue;
    const tinha = p.dataSugerida ?? p.agendadaPara?.slice(0, 10);
    if (p.status === "agendada") p.status = "aprovada";
    delete p.agendadaPara;
    delete p.dataSugerida;
    if (tinha && !p.historico.some((h) => h.acao === "Fila em espera" && h.em === FILA_EM_ESPERA.desde)) {
      p.historico.push({ em: FILA_EM_ESPERA.desde, por: "Leonardo", acao: "Fila em espera", nota: `${FILA_EM_ESPERA.motivo} Estava para ${tinha.slice(8, 10)}/${tinha.slice(5, 7)}.` });
    }
  }
  const hoje = primeiroDiaUtil();
  const desde = [hoje, INICIO_DA_FILA].sort().pop()!;
  const quando = `${hojeBrasilia()}T12:00:00Z`;
  for (const rede of ["instagram", "linkedin"] as const) {
    const daRede = ws.pecas.filter((p) => p.rede === rede);
    for (const p of daRede) {
      if (p.status === "agendada" && p.publicacao?.estado !== "publicando" && p.publicacao?.estado !== "publicada" && p.agendadaPara && Date.parse(p.agendadaPara) < Date.now()) {
        p.status = "aprovada";
        delete p.agendadaPara;
        p.historico.push({ em: quando, por: "Revisão diária", acao: "Agendamento vencido", nota: "A hora passou sem publicar. Voltou para a fila de aprovadas." });
      }
    }
    // Ocupadas por quem não muda: publicadas e agendadas.
    const ocupadas = new Set(daRede.filter((p) => p.status === "publicada" || p.status === "agendada").map((p) => p.publicacao?.em?.slice(0, 10) ?? p.dataSugerida).filter(Boolean) as string[]);
    const aprovadas = daRede.filter((p) => p.status === "aprovada" && !emEspera(p));
    // Datas fixas primeiro.
    for (const p of aprovadas) {
      const fixa = DATAS_FIXAS[p.id];
      if (fixa) {
        if (p.dataSugerida !== fixa) mover(p, fixa, quando);
        ocupadas.add(fixa);
      }
    }
    const fila = aprovadas
      .filter((p) => !DATAS_FIXAS[p.id])
      .sort((a, b) => (a.dataSugerida ?? "9999").localeCompare(b.dataSugerida ?? "9999"));
    // Fila sem buracos (Leonardo, 21/12/2026): cada aprovada fica com a primeira data livre, na ordem em que já estava.
    // Assim, quando um post sai ou some da fila, os seguintes sobem e o calendário mostra a sequência real.
    for (const p of fila) {
      const nova = proximoDiaLivre(desde, ocupadas);
      if (!nova) continue;
      if (p.dataSugerida !== nova) mover(p, nova, quando);
      ocupadas.add(nova);
    }
  }
}

function mover(p: Peca, nova: string, em: string) {
  const antes = p.dataSugerida;
  p.dataSugerida = nova;
  p.horario = HORARIO_PADRAO;
  const f = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
  p.historico.push({ em, por: "Revisão diária", acao: "Data revista", nota: antes ? `De ${f(antes)} para ${f(nova)}, às 19h.` : `Entra em ${f(nova)}, às 19h.` });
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
