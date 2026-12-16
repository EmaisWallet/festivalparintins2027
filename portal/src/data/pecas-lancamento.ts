import type { Peca } from "@/lib/types";

// Post institucional do lançamento do site (pedido do Leonardo, 15/12/2026). Refeito em 16/12/2026 a pedido dele:
// menos sobre os produtos e mais sobre a nova fase digital do Francês, a marca Experiences do Francês,
// hospitalidade corporativa de luxo e a cultura de cada lugar. Domínio novo: experiencesdofrances.com.br.
// Exceção ao foco do trimestre (Carnaval): não congela (ver FOCO.excecoes) e vai em primeiro na fila de aprovação.
// Lâminas: prints do site (build do main) dentro de uma janela de navegador, com foto do evento ao fundo.
// Gerador e prints: project-files/social/lancamento-site/ (gerar.js, prints/, out-v2/).

const LEGENDA = `A Experiences do Francês tem agora um endereço próprio: experiencesdofrances.com.br

O site reúne, em um só lugar, a forma como Alexis de Vaulx conduz empresas aos grandes eventos do Brasil e do mundo: hospitalidade corporativa de alto padrão para diretores, clientes, parceiros e convidados institucionais, com a cultura de cada lugar presente na experiência.

É o início de uma nova fase da marca, pensada para quem enxerga nas grandes experiências uma forma de construir relações.

experiencesdofrances.com.br
WhatsApp do Francês: (21) 98125-4099`;

const N = 6;
export const PECA_LANCAMENTO: Peca = {
  id: "l6-lancamento-site",
  titulo: "Institucional: a Experiences do Francês ganha um endereço próprio",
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
    "Pedido do Leonardo: post institucional da nova fase digital do Francês (site próprio, marca Experiences do Francês, hospitalidade corporativa e cultura local), não um catálogo de eventos. " +
    "Lâminas com prints reais do site. Sem datas nem preços. Trajetória do Alexis conforme o site (O Globo, 30/01/2026).",
  arquivos: Array.from({ length: N }, (_, i) => ({
    tipo: "imagem" as const,
    src: `/midia/pecas/lancamento/l6-lancamento-site-v2-0${i + 1}.jpg`,
    rotulo: `Lâmina ${i + 1}`,
  })),
  historico: [
    { em: "2026-12-16T00:05:00Z", por: "Agente de conteúdo", acao: "Criada", nota: "Post institucional do lançamento do site, em primeiro na fila de aprovação." },
    { em: "2026-12-16T18:40:00Z", por: "Agente de conteúdo", acao: "Refeita", nota: REFEITA_NOTA() },
  ],
  metricas: null,
  producao: { minutos: 45, ferramenta: "Claude Code + Playwright (prints do site e lâminas em HTML)", registradoEm: "2026-12-16T00:45:00Z", fonte: "Tempo de relógio da sessão, do pedido à arte pronta (1ª versão). Sem imagem gerada por IA." },
  fotosBase: ["global/terreo-lounge.jpg", "gp-sao-paulo/pista.jpg", "festival/arena-2024.jpg", "monaco/port-hercule.jpg", "camarote/fogos-camarote.jpg", "global/bar-verde-2.jpg"],
};

function REFEITA_NOTA() {
  return "Refeita a pedido do Leonardo: foco na nova fase digital e na marca, não nos produtos; domínio experiencesdofrances.com.br.";
}

// Peça já gravada no banco com a versão anterior: o Bastidor troca lâminas e legenda uma vez (ver store.ts).
export const LANCAMENTO_REFEITA = { id: PECA_LANCAMENTO.id, acao: "Refeita" };

// Legenda escrita pelo Alexis (pedido de ajuste de 16/12/2026, 15h33 em Brasília). Leonardo escolheu esta legenda
// para o post de sábado. Só revisão de português (vírgulas, concordância, crase) e o endereço trocado para o domínio
// novo; nenhuma frase cortada nem reescrita. O Bastidor aplica uma vez e a peça volta para a aprovação dele.
export const LEGENDA_ALEXIS = {
  id: PECA_LANCAMENTO.id,
  acao: "Legenda do Alexis aplicada",
  em: "2026-12-16T19:50:00Z",
  legenda: `Fomos buscar a EmaisMKT para desenhar e colocar no ar um site exclusivo para você e sua empresa: o site da Experiences do Francês.

Em um só endereço, uma agenda completa para colocar muito ritmo nos negócios.

Trabalhamos há mais de 17 anos com as melhores ações de marketing de relacionamento, endomarketing e networking nos grandes eventos do Brasil e do mundo. Oportunidades também de ativar sua marca com um público Triple A.

Cuidamos, em cada um dos eventos selecionados, de cada detalhe, levando seu convidado a uma experiência única e exclusiva. São experiências para uma vida.

Agenda 2027:
- Carnaval do Rio, camarote corporativo Global Hospitality, setor 9 da Sapucaí: 7, 8, 9 e 13 de fevereiro.
- Grande Prêmio de Mônaco, camarote Fairmont: 4 a 6 de junho.
- Festival de Parintins, 2 camarotes à sua escolha, de acordo com o seu Boi-Bumbá, Garantido ou Caprichoso: 25 a 27 de junho.
- Grande Prêmio de São Paulo, camarote Terrace em Interlagos: 5 a 7 de novembro.

Cada experiência é desenhada em conversa direta com Alexis de Vaulx.

experiencesdofrances.com.br
WhatsApp do Francês: (21) 98125-4099`,
};
