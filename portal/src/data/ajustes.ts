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

export const AJUSTES_APLICADOS: AjusteAplicado[] = [];
