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

export const AJUSTES_APLICADOS: AjusteAplicado[] = [
  // O mesmo pedido chegou duas vezes (envio duplicado), com 0,4 s de diferença.
  { ...LEGENDA_ALEXIS_16_12, ref: "2026-12-16T18:33:00.059Z" },
  { ...LEGENDA_ALEXIS_16_12, ref: "2026-12-16T18:33:00.447Z" },
];
