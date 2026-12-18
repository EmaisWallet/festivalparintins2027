import type { Peca } from "@/lib/types";

// Leva "Foco Carnaval" (15/12/2026). O Francês pediu que o trimestre inteiro seja sobre o Carnaval;
// os outros temas ficam congelados (ver src/data/foco.ts). Fotos do acervo da Global Hospitality
// (apresentação 2027, sem crédito de terceiros), nenhuma repetida com as peças ativas.
// Gerador: project-files/social/modelos-v4/biblioteca.js (peças c5-* e m5-*). Todo post sai em collab com @alexisdevaulx.

const CTA = "Fale com o Francês: (21) 98125-4099";
const DATAS = "Desfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13.";
const FONTE = "Apresentação Global Hospitality 2027 (site, página Global Hospitality).";

type Def = { id: string; titulo: string; pilar: string; arquivos: string[]; fotos: string[]; legenda: string; nota: string; fontes: string };

const DEFS: Def[] = [
  {
    id: "c5-antes-da-avenida", titulo: "Sapucaí: a noite começa antes da Avenida", pilar: "Hospitalidade",
    arquivos: ["c5-antes-da-avenida-01", "c5-antes-da-avenida-02", "c5-antes-da-avenida-03", "c5-antes-da-avenida-04", "c5-antes-da-avenida-05", "c5-antes-da-avenida-06"],
    fotos: ["hilton-fachada.jpg", "global/camiseta.jpg", "global/customizacao-1.jpg", "global/customizacao-2.jpg", "global/onibus.jpg", "global/celebrar.jpg", "global/fachada.jpg"],
    legenda: `Na Sapucaí, a noite começa antes da Avenida.\n\nO grupo faz o check-in num meeting point exclusivo, cada convidado customiza a própria camiseta e todo mundo segue junto, de transfer, até o camarote da Global Hospitality, no setor 9.\n\n${DATAS} ${CTA}`,
    nota: "A foto do ônibus é do Carnaval 2026 (está escrito no ônibus); a lâmina diz isso.",
    fontes: `${FONTE} Meeting point: check-in, camiseta customizada e transfer.`,
  },
  {
    id: "c5-bar-setor-9", titulo: "Sapucaí: o bar do setor 9", pilar: "Hospitalidade",
    arquivos: ["c5-bar-setor-9-01", "c5-bar-setor-9-02", "c5-bar-setor-9-03", "c5-bar-setor-9-04"],
    fotos: ["global/champagne.jpg", "global/whisky.jpg", "global/drink.jpg", "global/bar-vermelho.jpg"],
    legenda: `Do champagne francês ao chopp infinito.\n\nNo camarote da Global Hospitality, no setor 9, o open bar é all inclusive: whisky 21 anos, vodka e gin importados, drinks da casa, energético, refrigerante e água, do primeiro ao último desfile.\n\n${DATAS} ${CTA}`,
    nota: "Marcas de bebida aparecem nas fotos (parceiras do camarote).",
    fontes: `${FONTE} Lista do open bar premium.`,
  },
  {
    id: "m5-cozinha-de-chef", titulo: "Sapucaí: uma cozinha de chef, a noite toda", pilar: "Hospitalidade",
    arquivos: ["m5-cozinha-de-chef"], fotos: ["global/caviar.jpg"],
    legenda: `Uma cozinha de chef, a noite toda.\n\nNo setor 9, o menu degustação é criado por chefs renomados, com oito opções por dia. E tem buffet frio permanente, coquetel volante, culinária japonesa e sobremesas.\n\n${DATAS} ${CTA}`,
    nota: "Post único, formato moldura.",
    fontes: `${FONTE} Premium catering: menu degustação com 8 opções por dia.`,
  },
  {
    id: "m5-metro-quadrado", titulo: "Sapucaí: o luxo do metro quadrado", pilar: "Hospitalidade",
    arquivos: ["m5-metro-quadrado"], fotos: ["global/lounge-azul.jpg"],
    legenda: `No Carnaval, espaço é o artigo mais raro.\n\nEm vez de lotar, o camarote da Global Hospitality dá a cada convidado lugar para circular, sentar e viver a noite inteira com conforto.\n\n${DATAS} ${CTA}`,
    nota: "Post único. O Rio Private usa fotos do mesmo espaço; esta é do lounge azul.",
    fontes: `${FONTE} "O luxo do metro quadrado".`,
  },
  {
    id: "c5-sua-marca", titulo: "Carnaval para empresas: a sua marca no camarote", pilar: "Para empresas",
    arquivos: ["c5-sua-marca-01", "c5-sua-marca-02", "c5-sua-marca-03", "c5-sua-marca-04"],
    fotos: ["global/bar-verde.jpg", "global/espaco-marca.jpg", "global/ativacao-vitrine.jpg", "global/parede-logo.jpg"],
    legenda: `O camarote também pode ter a cara da sua marca.\n\nNa Global Hospitality, a empresa pode ter um espaço próprio, a logomarca nas camisas e pulseiras dos convidados, sampling no credenciamento, as vans e ônibus do traslado plotados e anúncios no LED e nas 10 TVs do camarote.\n\n${DATAS} Para montar a ação da sua empresa, fale com o Francês: (21) 98125-4099`,
    nota: "Post B2B. Sem preços. As lâminas 2 e 3 mostram marcas de clientes da Global (um espaço com logo e uma vitrine de joias): o Alexis confirma se pode mostrar antes de aprovar.",
    fontes: `${FONTE} Slide "Para empresas" (ativações de marca).`,
  },
];

export const PECAS_V5: Peca[] = DEFS.map((d) => ({
  id: d.id,
  titulo: d.titulo,
  rede: "instagram",
  formato: d.arquivos.length > 1 ? "carrossel" : "imagem",
  formatoDetalhe: d.arquivos.length > 1 ? `Carrossel · ${d.arquivos.length} lâminas` : "Post único",
  evento: "Sapucaí",
  pilar: d.pilar,
  leva: "v5",
  status: "em-aprovacao",
  horario: "19:00",
  collab: ["@alexisdevaulx"],
  legenda: d.legenda,
  nota: `${d.nota} Fonte: ${d.fontes}`,
  arquivos: d.arquivos.map((a, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v5/${a}.jpg`, rotulo: d.arquivos.length > 1 ? `Lâmina ${i + 1}` : "Post" })),
  historico: [{ em: "2026-12-15T14:30:00Z", por: "Agente de conteúdo", acao: "Criada", nota: "Leva Foco Carnaval: hospitalidade do setor 9, com fotos do acervo da Global." }],
  metricas: null,
  fotosBase: d.fotos,
}));
