import type { Store, Workspace, Peca } from "@/lib/types";
import { PECAS_V2 } from "./pecas-v2";
import { PECAS_V3, PAUTAS_V3, PAUTAS_SUBSTITUIDAS, PECAS_REMOVIDAS } from "./pecas-v3";
import { PECAS_V5 } from "./pecas-v5";
import { PECAS_V6 } from "./pecas-v6";
import { PECA_LANCAMENTO } from "./pecas-lancamento";
import { PECAS_ANO_NOVO } from "./pecas-ano-novo";
import { PECA_REEL_GLOBAL } from "./publicadas";
import { PECAS_V4, PAUTAS_V4, PAUTAS_SUBSTITUIDAS_V4, LEVAS_ARQUIVADAS, ARQUIVAMENTO } from "./pecas-v4";

// Dados iniciais do workspace Experiences do Francês.
// Tudo aqui vem do projeto (peças produzidas, doc de estratégia, leitura do perfil).
// Onde não há número medido, o campo fica vazio: o portal nunca inventa métrica.

const WA = "(21) 98125-4099";
const lam = (n: string) =>
  Array.from({ length: 7 }, (_, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/${n}-0${i + 1}.jpg`, rotulo: `Lâmina ${i + 1}` }));

const criada = (em: string, nota?: string) => ({ em, por: "Agente de conteúdo", acao: "Criada", nota });

const pecasV1: Peca[] = [
  {
    id: "rio-carrossel-ig", titulo: "5 curiosidades da Sapucaí", rede: "instagram", formato: "carrossel",
    formatoDetalhe: "Carrossel · 7 lâminas · 1080×1350", evento: "Sapucaí", pilar: "Cultura dos eventos",
    status: "em-aprovacao", dataSugerida: "2026-12-15", horario: "12h",
    legenda: `A Sapucaí foi erguida em 110 dias. 🎭\nE o nome oficial nem é Sapucaí.\n\nArrasta para ver 5 curiosidades do palco mais famoso do Carnaval, com as 12 escolas do Grupo Especial de 2027 noite por noite.\n\nManda para quem vai com você em fevereiro.\n\nNo camarote Global Hospitality, setor 9, seus clientes vivem a Avenida sem se preocupar com nada. Você convida, o Francês cuida do resto.\nFale com o Francês: ${WA}`,
    nota: "Publicar como collab com @alexisdevaulx. Fontes no rodapé de cada lâmina.",
    arquivos: lam("rio"),
    historico: [
      criada("2026-12-05T12:00:00Z", "Rodada 2 da vertical de social media."),
      { em: "2026-12-07T12:00:00Z", por: "Agente de conteúdo", acao: "Refeita", nota: "Fonte nova do site (DM Serif Display + Instrument Sans) e troca de fotos para cumprir a regra de 3+ pessoas por foto de desfile." },
    ],
  },
  {
    id: "rio-reel-ig", titulo: "Sapucaí em 30 segundos", rede: "instagram", formato: "reel",
    formatoDetalhe: "Reel · motion com narração · 30 s · 1080×1920", evento: "Sapucaí", pilar: "Cultura dos eventos",
    status: "em-aprovacao", dataSugerida: "2026-12-17", horario: "19h",
    legenda: `110 dias. Foi o tempo para erguer a Sapucaí. 🎭\n\nMais 4 curiosidades no vídeo, e as datas dos desfiles de 2027: 7, 8 e 9 de fevereiro.\n\nLeve seus clientes para o camarote Global Hospitality, setor 9.\nFale com o Francês: ${WA}`,
    nota: "Narração em voz sintética provisória. Versão final: o Alexis grava a mesma fala no celular (o sotaque é a marca).",
    arquivos: [{ tipo: "video", src: "/midia/pecas/reel-rio.mp4", poster: "/midia/pecas/reel-rio.jpg", rotulo: "Reel" }],
    historico: [
      criada("2026-12-05T12:00:00Z"),
      { em: "2026-12-07T12:00:00Z", por: "Agente de conteúdo", acao: "Refeita", nota: "Cenas com uma pessoa só saíram (r-apoteose, r-destaque); entraram bateria laranja, ala de músicos e celebração." },
    ],
  },
  {
    id: "parintins-carrossel-ig", titulo: "5 curiosidades de Parintins", rede: "instagram", formato: "carrossel",
    formatoDetalhe: "Carrossel · 7 lâminas · 1080×1350", evento: "Parintins", pilar: "Cultura dos eventos",
    status: "em-aprovacao", dataSugerida: "2027-01-12", horario: "12h",
    legenda: `Em Parintins, até a Coca-Cola escolhe um lado. 💙❤️\n\nSeparamos 5 curiosidades do Festival que quase ninguém conhece, da lata azul ao boi que não se nomeia.\n\nQual delas você não sabia? Conta aqui embaixo.\n\nEm 25, 26 e 27 de junho de 2027, o Francês leva empresas e convidados para viver o Festival por dentro: camarote no nível da arena, hospedagem na Kwati e tudo resolvido, do embarque ao último boi.\nFale com o Francês: ${WA}`,
    nota: "Publicar como collab com @alexisdevaulx.",
    arquivos: lam("parintins"),
    historico: [criada("2026-12-05T12:00:00Z"), { em: "2026-12-07T12:00:00Z", por: "Agente de conteúdo", acao: "Refeita", nota: "Fonte nova do site." }],
  },
  {
    id: "parintins-reel-ig", titulo: "Parintins em 40 segundos", rede: "instagram", formato: "reel",
    formatoDetalhe: "Reel · motion com narração · 39 s · 1080×1920", evento: "Parintins", pilar: "Cultura dos eventos",
    status: "em-aprovacao", dataSugerida: "2027-01-14", horario: "19h",
    legenda: `Você sabia que em Parintins a Coca-Cola é azul? 💙\n\nMais curiosidades do Festival no vídeo. Em junho de 2027, viva tudo isso por dentro, com o Francês.\nFale com o Francês: ${WA}`,
    nota: "Narração provisória, como no Reel da Sapucaí.",
    arquivos: [{ tipo: "video", src: "/midia/pecas/reel-parintins.mp4", poster: "/midia/pecas/reel-parintins.jpg", rotulo: "Reel" }],
    historico: [criada("2026-12-05T12:00:00Z"), { em: "2026-12-07T12:00:00Z", por: "Agente de conteúdo", acao: "Refeita", nota: "Fonte nova do site." }],
  },
  {
    id: "rio-doc-li", titulo: "Sapucaí: 5 curiosidades e a ordem dos desfiles de 2027", rede: "linkedin", formato: "documento",
    formatoDetalhe: "Documento (PDF) · 7 páginas", evento: "Sapucaí", pilar: "Mercado de eventos",
    status: "em-aprovacao", dataSugerida: "2026-12-16", horario: "8h",
    legenda: `O Sambódromo do Rio ficou pronto em 110 dias, em 1984, com cerca de 2,5 mil operários.\n\nHoje, o Carnaval é um dos poucos momentos do ano em que cliente, parceiro e time topam estar no mesmo lugar, na mesma noite. Em 2026, a festa movimentou R$ 5,7 bilhões no Rio e trouxe 110 mil estrangeiros (MTur/Embratur).\n\nEm 2027, os desfiles do Grupo Especial são em 7, 8 e 9 de fevereiro. Para quem planeja levar convidados, a hora de decidir é agora.\n\nNo documento: 5 curiosidades da Sapucaí e a ordem dos desfiles.\n\nPara montar a noite da sua empresa no camarote Global Hospitality, setor 9: WhatsApp ${WA}.`,
    nota: "Postar no perfil do Alexis e repostar na página. Sem link no texto; site no primeiro comentário.",
    arquivos: [{ tipo: "pdf", src: "/midia/pecas/linkedin-rio.pdf", rotulo: "PDF do LinkedIn" }, ...lam("rio")],
    historico: [criada("2026-12-05T12:00:00Z")],
  },
  {
    id: "parintins-doc-li", titulo: "Parintins: o que a Coca-Cola azul ensina sobre experiência", rede: "linkedin", formato: "documento",
    formatoDetalhe: "Documento (PDF) · 7 páginas", evento: "Parintins", pilar: "Experiência como resultado",
    status: "em-aprovacao", dataSugerida: "2027-01-13", horario: "8h",
    legenda: `Em Parintins, a Coca-Cola vende latas azuis.\n\nDesde 2007, a marca faz uma versão azul porque metade da cidade torce pelo Caprichoso e não compra a cor do rival.\n\nÉ o tipo de detalhe que mostra o que é o Festival: 3 noites, 26 mil lugares no Bumbódromo, mais de 120 mil visitantes em 2025 e uma rivalidade que as marcas respeitam em vez de ignorar.\n\nPara quem pensa em incentivo e relacionamento, isso importa. Levar um cliente a Parintins não é levar a um show. É colocá-lo dentro de uma cultura que poucos executivos conhecem de perto.\n\nNo documento, 5 curiosidades do Festival.\n\nEm junho de 2027, levamos empresas para viver o Festival por dentro, com camarote no nível da arena e hospedagem na Kwati. Para conversar: WhatsApp ${WA}.`,
    nota: "Perfil do Alexis primeiro; página repostando no dia seguinte.",
    arquivos: [{ tipo: "pdf", src: "/midia/pecas/linkedin-parintins.pdf", rotulo: "PDF do LinkedIn" }, ...lam("parintins")],
    historico: [criada("2026-12-05T12:00:00Z")],
  },
];

const arquivar = (p: Peca): Peca => (p.leva && LEVAS_ARQUIVADAS.includes(p.leva)
  ? { ...p, status: "arquivada", historico: [...p.historico, { em: ARQUIVAMENTO.em, por: "Agente de conteúdo", acao: "Arquivada", nota: ARQUIVAMENTO.nota }] }
  : p);
const pecas: Peca[] = [PECA_REEL_GLOBAL, PECA_LANCAMENTO, ...PECAS_ANO_NOVO, ...PECAS_V6, ...PECAS_V5, ...PECAS_V4, ...[...PECAS_V3, ...PECAS_V2, ...pecasV1.filter((p) => !PECAS_REMOVIDAS.includes(p.id)).map((p) => ({ ...p, leva: "v1" }))].map(arquivar)];

const pauta = (id: string, data: string, rede: "instagram" | "linkedin", titulo: string, pecaId?: string, pilar?: string) =>
  ({ id, data, rede, titulo, pecaId, pilar, origem: "Calendário proposto (rodada 2)" });

const frances: Workspace = {
  id: "ws_frances",
  slug: "experiences-do-frances",
  nome: "Experiences do Francês",
  cliente: "Alexis de Vaulx",
  porta_voz: "Alexis de Vaulx",
  whatsapp: WA,
  site: "https://www.experiencesdofrances.com.br",
  regras: [
    "Toda lâmina e cena com foto de fundo, nunca fundo chapado; degradê escuro atrás do texto.",
    "Foto de desfile sempre com 3 ou mais pessoas, nunca uma pessoa sozinha. Conferir o corte final (4:5 e 9:16).",
    "Títulos em DM Serif Display; texto em Instrument Sans.",
    "Sem preço em nenhuma peça. Toda chamada leva ao WhatsApp do Francês.",
    "Nunca impulsionar post com imagem de cliente ou nome de empresa sem autorização por escrito.",
    "O sócio da assessoria se escreve Elio (sem H, sem acento).",
  ],
  usuarios: [
    { id: "u_leonardo", nome: "Leonardo", papel: "admin", funcao: "Gestão do projeto" },
    { id: "u_alexis", nome: "Alexis de Vaulx", papel: "aprovador", funcao: "Porta-voz (o Francês)" },
    { id: "u_elio", nome: "Elio", papel: "colaborador", funcao: "Assessoria de imagem" },
  ],
  perfis: [
    {
      id: "p_alexis_ig", rede: "instagram", handle: "@alexisdevaulx", tipo: "pessoal", status: "ativo",
      observacao: "Perfil pessoal: mistura eventos, viagens e vida pessoal.",
      medicoes: [{ data: "2026-12-05", seguidores: 38800, posts: 2793, fonte: "Leitura manual do perfil público" }],
    },
    {
      id: "p_marca_ig", rede: "instagram", handle: "@experiencesdofrances", tipo: "marca", status: "ativo",
      observacao: "Instagram oficial da marca, já criado pelo Francês. Posts em collab com @alexisdevaulx. Seguidores ainda não medidos.",
      medicoes: [],
    },
    {
      id: "p_marca_li", rede: "linkedin", handle: "Página Experiences do Francês", tipo: "marca", status: "a-criar",
      observacao: "Página da empresa, com o Alexis como administrador.", medicoes: [],
    },
    {
      id: "p_alexis_li", rede: "linkedin", handle: "Alexis de Vaulx (perfil)", tipo: "pessoal", status: "ativo",
      observacao: "Perfil pessoal do Alexis no LinkedIn: número de conexões ainda não medido.", medicoes: [],
    },
  ],
  levas: [
    { id: "ano-novo", nome: "Feliz 2027", data: "2026-12-31", descricao: "Modelos de Ano-Novo para o perfil pessoal do Francês (pedido do Leonardo). Opções do mesmo post: basta escolher uma, mais o Story." },
    { id: "lancamento", nome: "Lançamento do site", data: "2026-12-16", descricao: "Post institucional do site no ar (pedido do Leonardo). Exceção ao foco no Carnaval e primeiro na fila de aprovação." },
    { id: "v5", nome: "Foco Carnaval", data: "2026-12-15", descricao: "O Francês pediu o trimestre inteiro sobre o Carnaval. 5 posts de hospitalidade do setor 9 (Global Hospitality); os outros temas ficaram congelados até depois do Carnaval." },
    { id: "v6", nome: "Carnaval diário", data: "2026-12-18", descricao: "Peças da rodada diária do agente de conteúdo: só Carnaval, fatos em 2+ fontes, nenhuma foto repetida." },
    { id: "v4", nome: "Biblioteca renovada", data: "2026-12-14", descricao: "12 posts de 15/12 a 14/01 com fotos novas em alta definição, nenhuma repetida entre as peças, créditos de cada foto. As levas anteriores foram para o arquivo." },
    { id: "v3", nome: "Calendário dez–jan", data: "2026-12-10", descricao: "Posts de 15/12 a 09/01 no formato dos modelos novos: curiosidade do evento, frase do Francês ou hospitalidade, contato. Todos em collab com @alexisdevaulx." },
    { id: "v2", nome: "Modelos novos", data: "2026-12-08", descricao: "Visual sem cara de IA: foto e legenda, bilhete do Alexis, detalhe, moldura, carrosséis mistos e Reel legendado." },
    { id: "v1", nome: "Primeira leva", data: "2026-12-05", descricao: "Documentos do LinkedIn. Os carrosséis e Reels desta leva, no formato antigo, saíram em 10/12." },
  ],
  pecas,
  pautas: [
    ...PAUTAS_V4,
    ...PAUTAS_V3,
    pauta("pa1", "2026-12-14", "instagram", "9 posts de abertura do perfil (grid)"),
    pauta("pa2", "2026-12-15", "instagram", "Carrossel: 5 curiosidades da Sapucaí", "rio-carrossel-ig"),
    pauta("pa3", "2026-12-16", "linkedin", "Documento: Sapucaí e desfiles de 2027", "rio-doc-li"),
    pauta("pa4", "2026-12-17", "instagram", "Reel: Sapucaí em 30 segundos", "rio-reel-ig"),
    pauta("pa5", "2026-12-18", "linkedin", "Alexis: por que um francês escolheu o Carnaval", undefined, "Opinião do Alexis"),
    pauta("pa6", "2026-12-22", "instagram", "Reel do Alexis: o que é um camarote por dentro", undefined, "Por dentro da experiência"),
    pauta("pa7", "2026-12-23", "linkedin", "Calendário de eventos 2027 para planejar o incentivo", undefined, "Mercado de eventos"),
    pauta("pa8", "2026-12-25", "instagram", "Story de Natal do Francês"),
    pauta("pa9", "2027-01-04", "instagram", "Carrossel: a jornada do convidado, do hotel à Avenida", undefined, "Por dentro da experiência"),
    pauta("pa10", "2027-01-06", "linkedin", "Documento: como medir o retorno de um camarote", undefined, "Experiência como resultado"),
    pauta("pa11", "2027-01-07", "instagram", "Reel: um mês para o Carnaval"),
    pauta("pa12", "2027-01-12", "instagram", "Carrossel: 5 curiosidades de Parintins", "parintins-carrossel-ig"),
    pauta("pa13", "2027-01-13", "linkedin", "Documento: o que a Coca-Cola azul ensina", "parintins-doc-li"),
    pauta("pa14", "2027-01-14", "instagram", "Reel: Parintins em 40 segundos", "parintins-reel-ig"),
    pauta("pa15", "2027-01-15", "linkedin", "Alexis: Parintins é o Carnaval que o Brasil não conhece", undefined, "Opinião do Alexis"),
  ],
  referencias: [
    { id: "r1", segmento: "camarote", nome: "NOSSO Camarote", tipo: "Camarote Sapucaí + F1 São Paulo e Miami", comunicacao: "Marca-evento com mais de 20 patrocinadores (Mercado&Consumo); em Miami e Interlagos o foco é relação com parceiros corporativos, não bilheteria.", licao: "O cliente corporativo compra relacionamento: mostrar o convidado bem recebido, não só o show." },
    { id: "r2", segmento: "camarote", nome: "Camarote Nº1", tipo: "Camarote Sapucaí", comunicacao: "Celebridades e collabs licenciadas (Tuc, Stanley, perfume); patrocínio é cerca de 30% da receita de Carnaval.", licao: "Celebridade gera mídia, mas é commodity cara; o Francês compete com curadoria e acesso." },
    { id: "r3", segmento: "camarote", nome: "Alma Rio", tipo: "Camarote Sapucaí", comunicacao: "Conceito claro (“electronic club” + “brazilian soul”), embaixadora famosa, Forbes Radio ao vivo de dentro.", licao: "Ter uma frase-conceito e um parceiro de mídia transmitindo de dentro." },
    { id: "r4", segmento: "camarote", nome: "Atmosfera (We Make + Privilège)", tipo: "Camarote novo, Sapucaí 2027", comunicacao: "Jornada que começa antes da chegada: ponto de encontro, customização de camisa, transfer.", licao: "Mostrar a jornada inteira do convidado, não só a noite." },
    { id: "r5", segmento: "rp", nome: "Juan Moraes", tipo: "RP pessoa física", comunicacao: "Mais de 13 anos de RP, 16 eventos em duas semanas de Carnaval, mistura famosos e “autoridades” de negócios.", licao: "O RP com nome próprio vira marca; bastidor do RP é conteúdo." },
    { id: "r6", segmento: "rp", nome: "David Brazil", tipo: "Promoter e personalidade de TV", comunicacao: "Presença constante em TV e revistas de fofoca.", licao: "Alcance de massa, mas tom oposto ao desejado: o Francês fala com decisor, não com fofoca." },
    { id: "r7", segmento: "hospitality", nome: "QuintEvents", tipo: "Hospitality global (F1, NBA, Kentucky Derby)", comunicacao: "White-label, do planejamento à análise pós-evento, 80+ ativações por ano.", licao: "Relatório pós-evento é parte do produto e vira post de prova." },
    { id: "r8", segmento: "incentivo", nome: "EAÍ?! (Business Experience)", tipo: "Agência de incentivo e eventos, SP", comunicacao: "Posiciona experiência como resultado de negócio, com indicadores medidos.", licao: "No LinkedIn, falar em resultado e número, não em festa." },
  ],
  achados: [
    { tema: "comprador", texto: "80% dos funcionários veem viagens e experiências como a forma mais relevante de reconhecimento; empresas com programas estruturados têm até 3 vezes mais chance de bater meta de vendas.", fonte: "Alagev via Panrotas" },
    { tema: "comprador", texto: "Na Copa de 2026, 40% dos mais de 607 mil pacotes de hospitality foram para compradores B2B.", fonte: "Alagev via Panrotas" },
    { tema: "comprador", texto: "Cerca de 20% do público do NOSSO na Sapucaí vem de fora do Brasil, o que favorece conteúdo bilíngue.", fonte: "InfoMoney" },
    { tema: "instagram", texto: "Sinais mais fortes do algoritmo: tempo assistido, curtidas por alcance e envios por alcance. Conteúdo original ganha mais distribuição que repost.", fonte: "Buffer" },
    { tema: "instagram", texto: "Reels alcançam 36% mais que carrosséis; carrosséis engajam 12% mais que Reels.", fonte: "Buffer" },
    { tema: "instagram", texto: "Carrosséis são salvos 9 vezes mais que imagem única; posts com hashtags tiveram 31% menos visualizações.", fonte: "Metricool" },
    { tema: "linkedin", texto: "Documentos (PDF em carrossel) têm a maior taxa de engajamento, 7% em páginas de empresa; conteúdo de pessoas supera o da página.", fonte: "Socialinsider" },
    { tema: "linkedin", texto: "Posts com link externo perdem cerca de 60% de alcance; enquetes caíram quase a zero.", fonte: "Dataslayer" },
  ],
  pesquisas: [
    { id: "pq1", titulo: "Benchmark do mercado de camarotes e experiências", data: "2026-12-04", status: "parcial", resumo: "8 referências mapeadas (camarotes, RPs, hospitality, incentivo) e o que aprender de cada uma. Falta medir seguidores e frequência: o Instagram bloqueia leitura automatizada sem login.", link: "https://claude.ai/artifact/XsGtht1tWxg99hoJtyEPsc" },
    { id: "pq2", titulo: "Leitura do perfil @alexisdevaulx", data: "2026-12-05", status: "concluida", resumo: "38,8 mil seguidores e 2.793 posts. Mistura vida pessoal; post fixado diz que a 17ª Feijoada não acontece em jan/2027. Engajamento visto: 107 curtidas e 17 comentários num post, 32 e 1 em outro (amostra pequena)." },
    { id: "pq3", titulo: "O que funciona em cada rede em 2026", data: "2026-12-04", status: "concluida", resumo: "Achados de Buffer, Metricool, Socialinsider e Dataslayer sobre formatos, alcance e engajamento no Instagram e no LinkedIn." },
    { id: "pq4", titulo: "Medição dos concorrentes (seguidores, frequência, top posts)", data: "2026-12-14", status: "planejada", resumo: "Primeira tarefa do agente quando a ferramenta de publicação (proposta: Metricool) estiver conectada." },
    { id: "pq5", titulo: "Padrões de post do segmento de experiência", data: "2026-12-14", status: "planejada", resumo: "Classificar os últimos 30 posts de cada referência por formato, gancho, presença de pessoa/anfitrião e chamada comercial." },
  ],
  campanhas: [
    { id: "c1", objetivo: "Conversas com empresas", rede: "Instagram", formato: "Anúncio com destino ao WhatsApp do Francês, a partir dos posts com chamada comercial", publico: "RJ e SP, 30 a 60 anos, interesses em eventos corporativos, viagens de negócio e marketing de incentivo", metrica: "Custo por conversa iniciada no WhatsApp", status: "rascunho", verba: null, janela: "Carnaval: meados de dez a fim de jan" },
    { id: "c2", objetivo: "Construir público", rede: "Instagram", formato: "Reels de curiosidade impulsionados para alcance", publico: "Semelhantes a quem interage com @alexisdevaulx e com o site", metrica: "Custo por seguidor qualificado", status: "rascunho", verba: null, janela: "Contínuo" },
    { id: "c3", objetivo: "Lembrança entre decisores", rede: "LinkedIn", formato: "Post do Alexis impulsionado pela página (Thought Leader Ad) e documento patrocinado", publico: "RH, marketing, comercial e diretoria; empresas médias e grandes; SP e RJ", metrica: "Custo por engajamento qualificado", status: "rascunho", verba: null, janela: "Parintins: mar a jun, pico abr e mai" },
    { id: "c4", objetivo: "Fechar quem já se interessou", rede: "Instagram e LinkedIn", formato: "Remarketing com o post de chamada", publico: "Quem viu 50% de um Reel, visitou o site ou salvou um carrossel", metrica: "Custo por conversa iniciada no WhatsApp", status: "rascunho", verba: null, janela: "Nas duas janelas" },
  ],
  pendencias: [
    { texto: "Escolher a ferramenta de publicação e métricas (recomendação: Metricool)", dono: "Leonardo", feito: false },
    { texto: "Definir quem aprova os posts e em quanto tempo", dono: "Leonardo", feito: false },
    { texto: "Rotina de 3 vídeos curtos por semana gravados pelo Alexis", dono: "Alexis", feito: false },
    { texto: "Liberar fotos e vídeos originais dos camarotes de 2025 e 2026", dono: "Alexis", feito: false },
    { texto: "Definir verba de impulsionamento", dono: "Leonardo", feito: false },
  ],
  links: [
    { rotulo: "Doc de estratégia de social media", url: "https://claude.ai/artifact/XsGtht1tWxg99hoJtyEPsc" },
    { rotulo: "Página de aprovação (rodada 2)", url: "https://claude.ai/artifact/UqjYtTvVELTzbip87Bd7LN" },
    { rotulo: "Site Experiences do Francês", url: "https://www.experiencesdofrances.com.br" },
  ],
};

frances.pautas = frances.pautas.filter((p) => !PAUTAS_SUBSTITUIDAS.includes(p.id) && !PAUTAS_SUBSTITUIDAS_V4.includes(p.id));

export const SEED: Store = { versao: 1, workspaces: [frances] };
