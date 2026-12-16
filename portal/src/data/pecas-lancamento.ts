import type { Peca } from "@/lib/types";

// Post institucional do lançamento do site (pedido do Leonardo, 15/12/2026, 21h de Brasília).
// Exceção ao foco do trimestre (Carnaval): não congela (ver FOCO.excecoes) e vai em primeiro na fila de aprovação.
// Lâminas: prints do site (build do main) dentro de uma janela de navegador, com foto do evento ao fundo.
// Gerador e prints: project-files/social/lancamento-site/ (gerar.js, prints/, out/).
// Datas checadas: F1 2027 (calendário oficial: Mônaco 4–6 jun, São Paulo 5–7 nov), Parintins 2027 (25–27 jun, 60ª edição),
// Sapucaí 2027 (7, 8, 9 e Campeãs 13 fev, memória do projeto e site).

const LEGENDA = `Apresentamos o site da Experiences do Francês.

Em um só endereço, a agenda de 2027 para empresas que desejam levar diretores, clientes, parceiros e convidados institucionais aos grandes eventos do Brasil e do mundo.

Carnaval do Rio, no camarote Global Hospitality, setor 9 da Sapucaí: 7, 8, 9 e 13 de fevereiro.
Grande Prêmio de Mônaco: 4 a 6 de junho.
Festival de Parintins: 25 a 27 de junho.
Grande Prêmio de São Paulo, em Interlagos: 5 a 7 de novembro.

Cada experiência é desenhada em conversa direta com Alexis de Vaulx.

experiencesdofrances.vercel.app
WhatsApp do Francês: (21) 98125-4099`;

const N = 7;
export const PECA_LANCAMENTO: Peca = {
  id: "l6-lancamento-site",
  titulo: "Institucional: o site da Experiences do Francês está no ar",
  rede: "instagram",
  formato: "carrossel",
  formatoDetalhe: `Carrossel · ${N} lâminas`,
  evento: "Institucional",
  pilar: "Institucional",
  leva: "lancamento",
  prioridade: 1,
  status: "em-aprovacao",
  horario: "19:00",
  collab: ["@alexisdevaulx"],
  legenda: LEGENDA,
  nota:
    "Pedido do Leonardo: post institucional do lançamento do site, exceção ao foco no Carnaval. Lâminas com prints reais do site. " +
    "Fontes das datas: calendário oficial da F1 2027 (Mônaco 4 a 6 de junho; São Paulo 5 a 7 de novembro), divulgação do Festival de Parintins 2027 (25 a 27 de junho) e datas da Sapucaí do projeto (7, 8, 9 e 13 de fevereiro).",
  arquivos: Array.from({ length: N }, (_, i) => ({
    tipo: "imagem" as const,
    src: `/midia/pecas/lancamento/l6-lancamento-site-0${i + 1}.jpg`,
    rotulo: `Lâmina ${i + 1}`,
  })),
  historico: [{ em: "2026-12-16T00:40:00Z", por: "Agente de conteúdo", acao: "Criada", nota: "Post institucional do lançamento do site, em primeiro na fila de aprovação." }, { em: "2026-12-16T00:35:00Z", por: "Agente de conteúdo", acao: "Texto revisado", nota: "Tom mais elegante e direto a pedido do Leonardo: sem jargões nem trocadilhos; o camarote Global recebe, o Francês leva; público de diretores, clientes, parceiros e convidados institucionais." }],
  metricas: null,
  producao: { minutos: 45, ferramenta: "Claude Code + Playwright (prints do site e lâminas em HTML)", registradoEm: "2026-12-16T00:45:00Z", fonte: "Tempo de relógio da sessão, do pedido à arte pronta. Sem imagem gerada por IA." },
  fotosBase: ["global/terreo-lounge.jpg", "gp-sao-paulo/pista.jpg", "global/bar-verde-2.jpg", "monaco/port-hercule.jpg", "festival/arena-2024.jpg", "gp-sao-paulo/arquibancada.jpg", "camarote/fogos-camarote.jpg"],
};
