import type { Peca } from "@/lib/types";

// Revisão das peças (pedido do Leonardo, 17/12/2026): nenhuma foto repetida entre peças ativas.
// Cada troca é aplicada uma vez só (marca "Fotos trocadas" no histórico) e não muda o status da peça:
// a legenda que o Alexis aprovou continua igual; só as lâminas repetidas mudam.
// Gerador das lâminas: project-files/social/modelos-v4/biblioteca.js.
const W = (arquivo: string) => `https://commons.wikimedia.org/wiki/File:${arquivo}`;
export type Troca = { id: string; em: string; nota: string } & Pick<Peca, "arquivos" | "fotosBase" | "creditos">;

export const TROCAS_DE_FOTO: Troca[] = [
  {
    id: "c3-sapucai",
    em: "2026-12-17T15:00:00Z",
    nota: "As lâminas 1, 3 e 4 eram as mesmas fotos de \"Sapucaí: a Avenida de Niemeyer\". Trocadas por fotos que não aparecem em nenhuma outra peça (ala e bateria na Avenida, champagne no setor 9). Legenda igual.",
    arquivos: [1, 2, 3, 4].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v3/c3-sapucai-0${i}.jpg?v=20261217`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["r-bateria-amarela.jpg", "sap-arquibancada.jpg", "global/champagne-balde.jpg", "r-avenida.jpg"],
    creditos: [
      { foto: "r-bateria-amarela", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
      { foto: "sap-arquibancada", autor: "Tomaz Silva/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Grande_Rio_2016_%28dsc5926%29.jpg") },
      { foto: "r-avenida", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
    ],
  },
];
