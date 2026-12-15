import type { Peca, Pauta } from "@/lib/types";

// Leva "Calendário dez–jan" (10/12/2026): posts de 15/12/2026 a 09/01/2027, 2 a 3 por semana,
// no formato dos modelos novos (curiosidade do evento → frase do Francês ou hospitalidade → contato).
// Gerador: project-files/social/modelos-v3/calendario.js. Todo post sai em collab com @alexisdevaulx.

const CTA = "Fale com o Francês: (21) 98125-4099";
const FRASE = "Frase em primeira pessoa: o Alexis revisa antes de publicar.";

type Def = {
  id: string; titulo: string; evento: string; pilar: string; data: string; horario: string;
  arquivos: string[]; legenda: string; nota: string; fontes?: string;
};

// Fotos de origem de cada peça, tiradas do gerador (calendario.js).
const FOTOS: Record<string, string[]> = {"c3-sapucai":["r-bateria-amarela.jpg","r-avenida.jpg","global/lounge-dourado.jpg","global/frisa.jpg"],"c3-parintins":["festival/arena-2024.jpg","p-tribo.jpg","kwati/kwati-12.jpg","p-rio-amazonas.jpg"],"m3-monaco-grampo":["monaco/curva-dupla.jpg"],"m3-sapucai-champagne":["global/champagne-balde.jpg"],"c3-monaco":["monaco/arquibancada-porto.jpg","monaco/terraco-cassino.jpg","monaco/convidados-cassino.jpg","monaco/port-hercule.jpg"],"m3-kwati":["kwati/kwati-05.jpg"],"c3-calendario-2027":["r-bateria.jpg","monaco/porto-circuito.jpg","p-boi-garantido.jpg","global/celebrar.jpg"],"m3-sapucai-tres-noites":["r-bateria-laranja.jpg"],"m3-global-mesa":["global/caviar.jpg"]};

const DEFS: Def[] = [
  {
    id: "c3-sapucai", titulo: "Sapucaí: a passarela que vira escola", evento: "Sapucaí", pilar: "Evento + hospitalidade",
    data: "2026-12-15", horario: "19:00",
    arquivos: ["c3-sapucai-01", "c3-sapucai-02", "c3-sapucai-03", "c3-sapucai-04"],
    legenda: `A Passarela do Samba se chama oficialmente Passarela Professor Darcy Ribeiro. Foi construída em 110 dias e, debaixo das arquibancadas, funcionam 115 salas de aula durante o resto do ano.\n\nEm fevereiro, a escola dá lugar ao desfile. No setor 9, com a Global Hospitality, a noite tem frisa, buffet e lounge.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro. ${CTA}`,
    nota: `Abre com curiosidade, lâmina 3 é o bilhete do Alexis, fecha com o contato. ${FRASE}`,
    fontes: "National Geographic Brasil (nome oficial, 110 dias, 115 salas de aula).",
  },
  {
    id: "c3-parintins", titulo: "Parintins: a arena em forma de boi", evento: "Parintins", pilar: "Evento + hospitalidade",
    data: "2026-12-17", horario: "19:00",
    arquivos: ["c3-parintins-01", "c3-parintins-02", "c3-parintins-03", "c3-parintins-04"],
    legenda: `O nome oficial do Bumbódromo é Centro Cultural de Parintins. Visto de cima, ele tem a forma de uma cabeça de boi estilizada, e a arena é dividida ao meio: um lado azul, do Caprichoso, e um lado vermelho, do Garantido.\n\nDepois de cada noite, o transfer leva os convidados de volta para a Kwati, na beira do rio.\n\nFestival de 2027: 25 a 27 de junho, com camarote e hospedagem num pacote só. ${CTA}`,
    nota: `Só pacote completo (camarote + Kwati), nada avulso. ${FRASE}`,
    fontes: "Portal Amazônia (nome oficial e formato de cabeça de boi).",
  },
  {
    id: "m3-monaco-grampo", titulo: "Mônaco: a curva mais lenta da F1", evento: "Mônaco", pilar: "Curiosidade do evento",
    data: "2026-12-19", horario: "11:00", arquivos: ["m3-monaco-grampo"],
    legenda: `O grampo do Fairmont, em Mônaco, é a curva mais lenta de todo o calendário da Fórmula 1. Os carros passam ali quase parando, a poucos metros de quem assiste.\n\nGrande Prêmio de Mônaco 2027: 4 a 6 de junho. ${CTA}`,
    nota: "Post único. A foto é de Mônaco, sem afirmar que é exatamente o grampo.",
    fontes: "Formula1.com (Fairmont Hairpin, curva mais lenta do calendário).",
  },
  {
    id: "m3-sapucai-champagne", titulo: "Sapucaí: o balde já gelado", evento: "Sapucaí", pilar: "Hospitalidade",
    data: "2026-12-22", horario: "19:00", arquivos: ["m3-sapucai-champagne"],
    legenda: `Antes da primeira escola entrar na Avenida, o balde já está gelado. Na Global Hospitality, setor 9, o convidado chega e encontra tudo pronto.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro. ${CTA}`,
    nota: "Detalhe de hospitalidade, sem texto grande na imagem.",
  },
  {
    id: "c3-monaco", titulo: "Mônaco: da largada ao Cassino", evento: "Mônaco", pilar: "Evento + hospitalidade",
    data: "2026-12-26", horario: "11:00",
    arquivos: ["c3-monaco-01", "c3-monaco-02", "c3-monaco-03", "c3-monaco-04"],
    legenda: `Em Mônaco, a primeira curva, Sainte Devote, fica a menos de 150 metros da largada. Logo depois, a pista passa na porta do Cassino de Monte Carlo, aberto em 1865.\n\nEm 2025, os convidados do Francês assistiram da Casino Square: credencial na mão e mesa pronta.\n\nGrande Prêmio de Mônaco 2027: 4 a 6 de junho. ${CTA}`,
    nota: `O local de 2027 ainda não está confirmado: a legenda fala de 2025. ${FRASE}`,
    fontes: "Formula1.com (Sainte Devote a menos de 150 m da pole; Cassino de 1865).",
  },
  {
    id: "m3-kwati", titulo: "Parintins: o dia na Kwati", evento: "Parintins", pilar: "Hospitalidade",
    data: "2026-12-29", horario: "19:00", arquivos: ["m3-kwati"],
    legenda: `Em Parintins, o dia é para descansar na Kwati, na beira do rio, com pensão completa. A noite é da arena.\n\nFestival de 2027: 25 a 27 de junho, com camarote e hospedagem num pacote só. ${CTA}`,
    nota: `Só pacote completo, nada avulso. ${FRASE}`,
  },
  {
    id: "c3-calendario-2027", titulo: "O calendário 2027 do Francês", evento: "Calendário 2027", pilar: "Portfólio",
    data: "2027-01-02", horario: "11:00",
    arquivos: ["c3-calendario-2027-01", "c3-calendario-2027-02", "c3-calendario-2027-03", "c3-calendario-2027-04"],
    legenda: `O ano de 2027 do Francês:\n\nFevereiro: Carnaval na Sapucaí, com a Global Hospitality (7, 8 e 9).\nJunho: Grande Prêmio de Mônaco (4 a 6).\nJunho: Festival de Parintins, no camarote do Francês (25 a 27).\nNovembro: GP de São Paulo, em Interlagos (5 a 7).\n\nPara garantir lugar em qualquer um deles, ${CTA.charAt(0).toLowerCase() + CTA.slice(1)}`,
    nota: "Primeiro post do ano. A última lâmina não usa foto de Interlagos (ainda não temos uma em alta).",
  },
  {
    id: "m3-sapucai-tres-noites", titulo: "Sapucaí: três noites de desfile", evento: "Sapucaí", pilar: "Curiosidade do evento",
    data: "2027-01-05", horario: "19:00", arquivos: ["m3-sapucai-tres-noites"],
    legenda: `Desde 2025, o Grupo Especial do Rio desfila em três noites. Em 2027, são 7, 8 e 9 de fevereiro.\n\nPara escolher a noite e levar seus clientes, ${CTA.charAt(0).toLowerCase() + CTA.slice(1)}`,
    nota: "Foto com grupo (regra de 3+ pessoas em desfile).",
    fontes: "National Geographic Brasil (três noites desde 2025).",
  },
  {
    id: "m3-global-mesa", titulo: "Sapucaí: a mesa acompanha a noite", evento: "Sapucaí", pilar: "Hospitalidade",
    data: "2027-01-07", horario: "19:00", arquivos: ["m3-global-mesa"],
    legenda: `Na Avenida, a noite é longa. No setor 9 da Global Hospitality, o buffet acompanha do primeiro ao último desfile.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro. ${CTA}`,
    nota: "Moldura com foto do buffet da Global.",
  },
];

export const PECAS_V3: Peca[] = DEFS.map((d) => ({
  id: d.id,
  titulo: d.titulo,
  rede: "instagram",
  formato: d.arquivos.length > 1 ? "carrossel" : "imagem",
  formatoDetalhe: d.arquivos.length > 1 ? `Carrossel · ${d.arquivos.length} lâminas` : "Post único",
  evento: d.evento,
  pilar: d.pilar,
  leva: "v3",
  status: "em-aprovacao",
  dataSugerida: d.data,
  horario: d.horario,
  collab: ["@alexisdevaulx"],
  legenda: d.legenda,
  nota: d.fontes ? `${d.nota} Fonte: ${d.fontes}` : d.nota,
  arquivos: d.arquivos.map((a, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v3/${a}.jpg`, rotulo: d.arquivos.length > 1 ? `Lâmina ${i + 1}` : "Post" })),
  historico: [{ em: "2026-12-10T18:00:00Z", por: "Agente de conteúdo", acao: "Criada", nota: "Leva do calendário dez–jan, no formato dos modelos novos." }],
  metricas: null,
  fotosBase: FOTOS[d.id],
}));

const origem = "Calendário dez–jan (10/12/2026)";
export const PAUTAS_V3: Pauta[] = [
  ...DEFS.map((d, i) => ({ id: `pv3-${i + 1}`, data: d.data, rede: "instagram" as const, titulo: d.titulo, pilar: d.pilar, pecaId: d.id, origem })),
  { id: "pv3-gp-sp", data: "2027-01-09", rede: "instagram", titulo: "GP de São Paulo: Interlagos ao contrário (aguarda foto em alta)", pilar: "Curiosidade do evento", origem },
];

// Pautas antigas do Instagram nesse período, substituídas por esta leva.
export const PAUTAS_SUBSTITUIDAS = ["pa1", "pa2", "pa4", "pa6", "pa8", "pa9", "pa11", "pa12", "pa14"];

// Posts e Reels da primeira leva no formato antigo, apagados a pedido do Leonardo (10/12/2026).
export const PECAS_REMOVIDAS = ["rio-carrossel-ig", "rio-reel-ig", "parintins-carrossel-ig", "parintins-reel-ig"];

// Peças da v3 refeitas depois (lâminas novas no mesmo arquivo). Entram uma vez nos dados guardados.
// c3-sapucai: refeita em 15/12/2026 a partir da legenda reescrita pelo Alexis.
const W = (arquivo: string) => `https://commons.wikimedia.org/wiki/File:${arquivo}`;
export const REFEITAS_V3: Record<string, Pick<Peca, "creditos" | "fotosBase" | "nota">> = {
  "c3-sapucai": {
    fotosBase: ["sap-apoteose.jpg", "sap-arquibancada.jpg", "global/lounge-dourado.jpg", "sap-carruagem.jpg"],
    nota: "Lâminas refeitas em 15/12 a partir da legenda do Alexis: 1984 e a escola no Sambódromo, a noite no setor 9, datas com as Campeãs (13/02). Créditos das fotos no 1º comentário.",
    creditos: [
      { foto: "sap-apoteose", autor: "Fernando Frazão/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Imperatriz_Leopoldinense_2014_%28906176%29.jpg") },
      { foto: "sap-arquibancada", autor: "Tomaz Silva/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Grande_Rio_2016_%28dsc5926%29.jpg") },
      { foto: "sap-carruagem", autor: "Tomaz Silva/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Grande_Rio_2016_%28dsc5576%29.jpg") },
    ],
  },
};
