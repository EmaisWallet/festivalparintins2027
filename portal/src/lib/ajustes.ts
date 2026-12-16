import type { Peca, Workspace, EventoHistorico } from "./types";

// Painel de ajustes: cada "Ajuste pedido" no histórico de uma peça vira um item.
// Os pedidos novos entram sozinhos (o painel lê o histórico na hora).
// Situação:
// - aplicado: há um "Ajuste aplicado" ligado a este pedido (pelo painel ou por código);
// - a-conferir: a peça mudou depois do pedido (legenda editada, refeita…), mas ninguém ligou a mudança ao pedido;
// - pendente: nada mudou desde o pedido.
export type SituacaoAjuste = "pendente" | "a-conferir" | "aplicado";

export interface Ajuste {
  id: string; // `${pecaId}@${pedidoEm}`
  workspace: string;
  pecaId: string;
  peca: string;
  rede: Peca["rede"];
  evento: string;
  statusPeca: Peca["status"];
  pedidoEm: string;
  pedidoPor: string;
  pedido: string; // texto exatamente como foi escrito
  situacao: SituacaoAjuste;
  interpretacao?: string;
  aplicadoEm?: string;
  aplicadoPor?: string;
  versao?: string; // o que mudou na peça
  mudancasDepois: { em: string; por: string; acao: string; nota?: string }[];
  legendaAtual: string;
}

// Eventos que mudam a peça (contam como "algo foi feito" depois de um pedido).
const MUDANCAS = ["Legenda editada", "Legenda do Alexis aplicada", "Refeita", "Texto revisado", "Fatos checados", "Nova versão"];

export const ajusteId = (pecaId: string, em: string) => `${pecaId}@${em}`;

export function ajustesDe(ws: Workspace): Ajuste[] {
  const lista: Ajuste[] = [];
  for (const p of ws.pecas) {
    const h = [...p.historico].sort((a, b) => a.em.localeCompare(b.em));
    const pedidos = h.filter((x) => x.acao === "Ajuste pedido");
    pedidos.forEach((ped, i) => {
      const prox = pedidos[i + 1]?.em;
      const depois = (x: EventoHistorico) => x.em > ped.em && (!prox || x.em < prox);
      const aplicado = h.find((x) => x.acao === "Ajuste aplicado" && x.ref === ped.em);
      const mudancas = h.filter((x) => depois(x) && MUDANCAS.includes(x.acao)).map(({ em, por, acao, nota }) => ({ em, por, acao, nota }));
      lista.push({
        id: ajusteId(p.id, ped.em),
        workspace: ws.slug,
        pecaId: p.id,
        peca: p.titulo,
        rede: p.rede,
        evento: p.evento,
        statusPeca: p.status,
        pedidoEm: ped.em,
        pedidoPor: ped.por,
        pedido: ped.nota ?? "",
        situacao: aplicado ? "aplicado" : mudancas.length ? "a-conferir" : "pendente",
        interpretacao: aplicado?.interpretacao,
        aplicadoEm: aplicado?.em,
        aplicadoPor: aplicado?.por,
        versao: aplicado?.nota,
        mudancasDepois: mudancas,
        legendaAtual: p.legenda,
      });
    });
  }
  // Pendentes primeiro; dentro de cada grupo, o mais novo em cima.
  const ordem: Record<SituacaoAjuste, number> = { pendente: 0, "a-conferir": 1, aplicado: 2 };
  return lista.sort((a, b) => ordem[a.situacao] - ordem[b.situacao] || b.pedidoEm.localeCompare(a.pedidoEm));
}

export const SITUACAO: Record<SituacaoAjuste, string> = { pendente: "Pendente", "a-conferir": "A conferir", aplicado: "Aplicado" };
