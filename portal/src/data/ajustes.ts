// Ajustes do Alexis aplicados por código (num PR), para o painel de ajustes mostrar o pedido como "Aplicado".
// Cada linha vira um evento "Ajuste aplicado" no histórico da peça, uma vez só.
// ref = a data ISO exata do "Ajuste pedido" (aparece no painel e no endpoint /api/ajustes).
// Regra do Bastidor (Leonardo, 15/12/2026): o pedido é salvo, interpretado e aplicado o mais perto
// possível do que o Alexis pediu (corrigindo só o português). A palavra final é dele.
export interface AjusteAplicado {
  pecaId: string;
  ref: string;
  em: string; // quando foi aplicado (ISO)
  por: string;
  interpretacao: string; // como o pedido foi lido
  versao: string; // o que mudou na peça (a versão aplicada)
}

const LEGENDA_ALEXIS_16_12 = {
  pecaId: "l6-lancamento-site",
  em: "2026-12-16T19:50:00Z",
  por: "Agente de conteúdo",
  interpretacao: "O Alexis mandou a legenda inteira escrita por ele: usar o texto dele como legenda do post institucional (escolha do Leonardo para o post de sábado).",
  versao: "Legenda trocada pelo texto do Alexis, só com revisão de português (vírgulas, concordância, crase) e o endereço .vercel.app trocado por experiencesdofrances.com.br. Lâminas mantidas. A peça voltou para a aprovação dele.",
};

const LEGENDAS_18_12 = { em: "2026-12-18T15:00:00Z", por: "Agente de conteúdo" };
const VERSAO_LEGENDA = "Legenda trocada pelo texto do Alexis, com revisão de português (vírgulas, crases, concordância, digitação) e formatação de legenda de Instagram (parágrafos e marcadores •). No fim, a linha padrão de datas e contato do Francês. Voltou para a aprovação dele.";

export const AJUSTES_APLICADOS: AjusteAplicado[] = [
  { ...LEGENDAS_18_12, pecaId: "m5-metro-quadrado", ref: "2026-12-18T13:36:59.798Z", interpretacao: "O Alexis escreveu a legenda inteira (o luxo do distanciamento social): usar o texto dele.", versao: VERSAO_LEGENDA },
  { ...LEGENDAS_18_12, pecaId: "m5-cozinha-de-chef", ref: "2026-12-18T13:16:43.790Z", interpretacao: "O Alexis escreveu a legenda inteira (alta gastronomia da Carmelita Gastronomia): usar o texto dele.", versao: VERSAO_LEGENDA },
  { ...LEGENDAS_18_12, pecaId: "c5-bar-setor-9", ref: "2026-12-18T12:42:34.239Z", interpretacao: "O Alexis escreveu a legenda inteira (o bar premium): usar o texto dele.", versao: VERSAO_LEGENDA },
  { ...LEGENDAS_18_12, pecaId: "c5-antes-da-avenida", ref: "2026-12-18T13:03:36.381Z", interpretacao: "Duas coisas: (1) a legenda inteira escrita por ele (credenciamento no hotel, meeting point, vans, desembarque); (2) o carrossel deve mostrar o hotel Hilton, a customização, as vans de luxo, os clientes no embarque (arquivo de fotos do camarote) e o desembarque.", versao: VERSAO_LEGENDA + " Carrossel refeito com 5 lâminas na ordem dele, com o que existe no acervo da Global: customização (2 lâminas), transfer do meeting point, desembarque em frente ao camarote e fecho. Faltam fotos do Hilton, das vans da Brummie Lines e do embarque: pedidas ao Alexis." },
  // O mesmo pedido chegou duas vezes (envio duplicado), com 0,4 s de diferença.
  { ...LEGENDA_ALEXIS_16_12, ref: "2026-12-16T18:33:00.059Z" },
  { ...LEGENDA_ALEXIS_16_12, ref: "2026-12-16T18:33:00.447Z" },
  // Pedidos do Alexis de 18/12 à noite, aplicados em 19/12.
  { pecaId: "m5-cozinha-de-chef", ref: "2026-12-18T22:19:10.701Z", em: "2026-12-19T12:00:00Z", por: "Agente de conteúdo", interpretacao: "Trocar a primeira linha da legenda por \"Sapucaí: arte culinária em todas as noites\" (ele achou que soa melhor).", versao: "Primeira linha trocada; resto da legenda igual. Voltou para a aprovação dele." },
  { pecaId: "c5-bar-setor-9", ref: "2026-12-18T22:15:55.854Z", em: "2026-12-19T12:00:00Z", por: "Agente de conteúdo", interpretacao: "Faltou o \"e\" na primeira linha: \"Camarote corporativo Global Hospitality e o bar premium da Marquês de Sapucaí!\" (os dois-pontos saem).", versao: "Primeira linha com o \"e\" no lugar dos dois-pontos; resto igual. Voltou para a aprovação dele." },
  { pecaId: "c5-antes-da-avenida", ref: "2026-12-18T22:11:33.222Z", em: "2026-12-19T12:00:00Z", por: "Agente de conteúdo", interpretacao: "Não gostou da última foto (fachada do camarote); pediu outra mais bonita. O resto está ok.", versao: "Última lâmina trocada pela taça do camarote Global Hospitality, foto que ainda não aparece em nenhuma outra peça. Voltou para a aprovação dele." },
  // Pedidos do Alexis de 30/12, aplicados em 31/12.
  { pecaId: "m6-sapucai-campeas", ref: "2026-12-30T14:44:10.270Z", em: "2026-12-31T12:00:00Z", por: "Agente de conteúdo", interpretacao: "O Alexis reescreveu o texto: a primeira linha (5 noites de Série Ouro e Grupo Especial, as 6 melhores voltam) vai na lâmina e abre a legenda; o resto vira a legenda.", versao: "Lâmina com a frase dele e legenda trocada pelo texto dele, só com revisão de português (\"Outo\" → Ouro, \"série Especial\" → Grupo Especial, crase, hífen e vírgulas). Voltou para a aprovação dele." },
  { pecaId: "m6-sapucai-ensaios", ref: "2026-12-30T23:12:11.407Z", em: "2026-12-31T12:00:00Z", por: "Agente de conteúdo", interpretacao: "Trocar a foto da capa (ele não gostou de como a foto ficou).", versao: "Capa trocada por passistas e um passista no camarote, foto que não aparece em nenhuma outra peça. Legenda igual. Voltou para a aprovação dele." },
];
