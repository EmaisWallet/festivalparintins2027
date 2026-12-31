import type { Peca } from "@/lib/types";

// Modelos de Feliz 2027 para o perfil pessoal do Francês (pedido do Leonardo, 31/12/2026).
// Só a foto dele e a mensagem de Ano-Novo: sem marca, datas de evento nem contato.
// São opções do mesmo post (mesma foto): o Alexis escolhe uma, mais o Story se quiser. Por isso o "grupo".
// Exceção ao foco do trimestre (FOCO.excecoes) e data fixa em 01/01/2027 (DATAS_FIXAS), fora da fila do Carnaval.
// Gerador: project-files/social/feliz-2027/.
const EM = "2026-12-31T12:15:00Z";
const LEGENDA = `Feliz 2027!

Um brinde a quem esteve comigo em 2026 e a tudo o que vamos celebrar juntos no ano que começa.

Saúde, alegria e grandes encontros.

Alexis de Vaulx`;

const DEFS = [
  { id: "feliz-2027-dourado", titulo: "Feliz 2027: dourado", detalhe: "2027 em dourado, atrás do Alexis" },
  { id: "feliz-2027-brinde", titulo: "Feliz 2027: o brinde", detalhe: "foto inteira, com a mensagem embaixo" },
  { id: "feliz-2027-moldura", titulo: "Feliz 2027: moldura clara", detalhe: "foto com margem clara e a mensagem em bordô" },
  { id: "feliz-2027-story", titulo: "Feliz 2027: Story", detalhe: "versão vertical do modelo dourado", story: true },
];

export const PECAS_ANO_NOVO: Peca[] = DEFS.map((d, i) => ({
  id: d.id,
  titulo: d.titulo,
  rede: "instagram",
  formato: d.story ? "story" : "imagem",
  formatoDetalhe: d.story ? "Story · 1080×1920" : "Post único",
  evento: "Ano-Novo",
  pilar: "Mensagem do Francês",
  leva: "ano-novo",
  grupo: "feliz-2027",
  prioridade: i + 1,
  status: "em-aprovacao",
  horario: "19:00",
  collab: [], // sai no perfil pessoal dele
  legenda: LEGENDA,
  nota: `Opção ${i + 1} de ${DEFS.length} (${d.detalhe}). As opções usam a mesma foto de propósito: basta aprovar uma, mais o Story. Para o perfil pessoal do Alexis, sem referência à Experiences do Francês. Foto dele do acervo: ampliada, com a carta de baralho do cenário apagada; rosto e corpo intactos.`,
  arquivos: [{ tipo: "imagem", src: `/midia/pecas/ano-novo/${d.id}.jpg`, rotulo: d.story ? "Story" : "Post" }],
  historico: [{ em: EM, por: "Agente de conteúdo", acao: "Criada", nota: "Modelos de Feliz 2027 pedidos pelo Leonardo." }],
  metricas: null,
  fotosBase: ["alexis-de-vaulx.jpg"],
}));
