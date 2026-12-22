import type { Peca } from "@/lib/types";

// Posts que já foram ao ar à mão no app do Instagram (o Leonardo posta, o Alexis em collab).
// O Bastidor marca como publicada uma vez, com o link, a data real, as lâminas e a legenda que saíram,
// e atualiza as métricas públicas (curtidas e comentários) sempre que uma leitura mais nova entra aqui.
// Alcance, salvos e compartilhamentos só aparecem com a API oficial ou com o login do dono do post.

export type PublicadaAMao = {
  id: string;
  em: string; // ISO, hora real do post
  link: string;
  legenda?: string; // legenda como saiu no Instagram
  arquivos?: Peca["arquivos"]; // lâminas como saíram
  nota: string;
  metricas: NonNullable<Peca["metricas"]>;
};

const FONTE = "Instagram, contagem pública (curtidas e comentários)";

const LEGENDA_LANCAMENTO = `Fomos buscar a E+MKT para desenhar e colocar no ar um site exclusivo para você e sua empresa: o site da Experiences do Francês.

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
Link na Bio
WhatsApp do Francês: (21) 98125-4099`;

export const PUBLICADAS_A_MAO: PublicadaAMao[] = [
  {
    id: "l6-lancamento-site",
    em: "2026-12-19T20:40:42Z",
    link: "https://www.instagram.com/p/DhJMZvPpN_C/",
    legenda: LEGENDA_LANCAMENTO,
    arquivos: Array.from({ length: 7 }, (_, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/lancamento/l6-lancamento-site-publicado-0${i + 1}.jpg`, rotulo: `Lâmina ${i + 1}` })),
    nota: "Saiu em 19/12 com a capa do globo (pedido do Francês), 7 lâminas e a legenda do Alexis.",
    metricas: { curtidas: 19, comentarios: 3, fonte: FONTE, em: "2026-12-21" },
  },
  {
    id: "c3-sapucai",
    em: "2026-12-22T20:37:14Z",
    link: "https://www.instagram.com/p/DhQ7W8-k7MP/",
    nota: "Primeiro post com o Alexis na capa (com passistas no camarote). 5 lâminas, legenda do Alexis.",
    metricas: { curtidas: 0, comentarios: 0, fonte: FONTE, em: "2026-12-22" },
  },
  {
    id: "r5-reel-global-setor-9",
    em: "2026-12-15T23:55:00Z",
    link: "https://www.instagram.com/reel/Dg_QXq7o0Y6/",
    nota: "Primeiro post da nova fase: Reel do camarote Global Hospitality.",
    metricas: { curtidas: 35, comentarios: 11, fonte: FONTE, em: "2026-12-21" },
  },
];

// O Reel do camarote foi editado fora do Bastidor (vídeo do passeio 3D, sem som; música escolhida no próprio Reels).
// Entra aqui só para o histórico ficar completo.
export const PECA_REEL_GLOBAL: Peca = {
  id: "r5-reel-global-setor-9",
  titulo: "Reel: o camarote Global Hospitality por dentro",
  rede: "instagram",
  formato: "reel",
  formatoDetalhe: "Reel · 66 s",
  evento: "Sapucaí",
  pilar: "Hospitalidade",
  status: "publicada",
  dataSugerida: "2026-12-15",
  horario: "20:55",
  collab: ["@alexisdevaulx"],
  legenda: `Descubra em primeira mão o ambiente que faltava para sua empresa e venha fazer grandes negócios durante o maior espetáculo da Terra.

Aqui você encontra classe, sofisticação e luxo com distanciamento social, alta gastronomia e público seleto.

As melhores ações de endomarketing, marketing de relacionamento e networking estão aqui.

Nosso Menu 2027 viajará por 7 das 10 melhores gastronomias do mundo, de acordo com as avaliações globais mais recentes do TasteAtlas Awards.

Carnaval 2027: 7, 8, 9 e 13 de fevereiro. Últimos ingressos. Fale com o Francês pelo WhatsApp (21) 98125-4099.

Imagens ilustrativas. Sujeito a alteração.

Este negócio é show!
#carnaval2027 #melhoresdestinos #riodejaneiro #carnival #eventos`,
  nota: "Vídeo do passeio 3D do camarote (feito por terceiro), com a assinatura do Francês no fim. Postado à mão, em collab. A prévia aqui é uma cópia leve, sem som.",
  arquivos: [{ tipo: "video", src: "/midia/pecas/reels/r5-global-setor-9.mp4", poster: "/midia/pecas/reels/r5-global-setor-9.jpg", rotulo: "Reel" }],
  historico: [{ em: "2026-12-15T23:55:00Z", por: "Leonardo", acao: "Publicada à mão no Instagram", nota: "https://www.instagram.com/reel/Dg_QXq7o0Y6/" }],
  metricas: null,
  publicacao: { estado: "publicada", conta: "à mão", link: "https://www.instagram.com/reel/Dg_QXq7o0Y6/", em: "2026-12-15T23:55:00Z" },
};
