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
];
