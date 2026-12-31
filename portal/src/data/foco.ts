import type { Peca } from "@/lib/types";

// Foco editorial do trimestre (pedido do Francês, passado pelo Leonardo em 15/12/2026):
// aprovações e novas criações só de Carnaval. Os outros temas ficam congelados (não são apagados)
// e voltam depois do Carnaval, pelo botão "Descongelar" na página da peça.
export const FOCO = {
  rotulo: "Carnaval",
  eventos: ["Sapucaí", "Carnaval"],
  em: "2026-12-15T14:00:00Z",
  // Exceções pedidas pelo Leonardo: peças fora do Carnaval que não congelam.
  excecoes: ["l6-lancamento-site", "feliz-2027-dourado", "feliz-2027-brinde", "feliz-2027-moldura", "feliz-2027-story"] as string[],
  nota: "Congelada: neste trimestre o foco é o Carnaval (pedido do Francês, 15/12/2026). Volta depois do Carnaval.",
};

export const noFoco = (p: Pick<Peca, "evento" | "id">) => FOCO.eventos.includes(p.evento) || FOCO.excecoes.includes(p.id);
