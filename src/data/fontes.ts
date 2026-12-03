/**
 * Fontes de todos os dados públicos citados no site.
 * Regra do projeto: nenhum número sem fonte. Projeções aparecem como projeção.
 */
export const FONTES = {
  overdrive: {
    titulo: 'Overdrive, 05/11/2026 — Festival de Parintins 2027: ingressos',
    url: 'https://gameoverdrive.com.br/festival-parintins-2027-ingressos-precos-onde-comprar/',
  },
  g1: {
    titulo: 'g1 Amazonas, 04/11/2026 — Festival de Parintins 2027: venda de ingressos',
    url: 'https://g1.globo.com/am/amazonas/noticia/2026/11/04/festival-de-parintins-2027-venda-de-ingressos-comeca-em-novembro-com-precos-de-ate-r-4800.ghtml',
  },
  portalAmazonia: {
    titulo: 'Portal Amazônia, 03/07/2025 — balanço do Festival 2025',
    url: 'https://portalamazonia.com/turismo/festival-parintins-2025-visitas/',
  },
  meioMensagem: {
    titulo: 'Meio & Mensagem, 21/07/2026 — Parintins 2026: os números das marcas',
    url: 'https://www.meioemensagem.com.br/marketing/parintins-2026-os-numeros-das-marcas-no-festival',
  },
  propmark: {
    titulo: 'Propmark, 25/06/2026 — 17 patrocinadores e R$ 193 milhões em 2026',
    url: 'https://propmark.com.br/mercado/festival-de-parintins-chega-com-17-patrocinadores-em-2026-e-deve-movimentar-r-193-milhoes-em-2026/',
  },
  wikipedia: {
    titulo: 'Wikipedia — Parintins Folklore Festival',
    url: 'https://en.wikipedia.org/wiki/Parintins_Folklore_Festival',
  },
  estadoMinas: {
    titulo: 'Estado de Minas, 08/06/2026 — Festival de Parintins 2026: datas e bois',
    url: 'https://www.em.com.br/emgiro/2026/06/7436705-festival-de-parintins-2026-datas-bois-e-a-disputa-que-para-o-amazonas.html',
  },
  oglobo: {
    titulo: 'O Globo, 30/01/2026 — Quem é Alexis de Vaulx',
    url: 'https://oglobo.globo.com/ela/gente/noticia/2026/01/30/quem-e-alexis-de-vaulx-o-frances-que-atua-entre-feijoadas-camarotes-e-festivais-no-carnaval-do-rio.ghtml',
  },
  parintins24: {
    titulo: 'Parintins 24hs, 07/06/2017 — Camarote Amazon Best no Bumbódromo',
    url: 'https://parintins24hs.com.br/camarote-amazon-best-e-lancado-com-134-m2-no-bumbodromo-e-abre-vendas-de-ingressos/',
  },
  kwati: {
    titulo: 'Kwati River Club',
    url: 'https://kwaticlub.com/',
  },
} as const;

export type ChaveFonte = keyof typeof FONTES;

/** Ordem em que as notas aparecem no rodapé (números sobrescritos). */
export const ORDEM_FONTES: ChaveFonte[] = [
  'wikipedia',
  'overdrive',
  'g1',
  'portalAmazonia',
  'meioMensagem',
  'propmark',
  'estadoMinas',
  'oglobo',
  'parintins24',
  'kwati',
];

export const nota = (k: ChaveFonte) => ORDEM_FONTES.indexOf(k) + 1;
