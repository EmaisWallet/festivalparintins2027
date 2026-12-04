/**
 * Portfólio de experiências do Francês.
 *
 * Para incluir um evento novo: adicione um item aqui. Com `destaque: true` ele entra na vitrine
 * da página inicial (painéis que abrem no hover); sem destaque, entra em "Portfólio completo".
 * Recomendado: no máximo 4 destaques. A página do evento fica em src/pages/<slug>/index.astro.
 */
import type { OrigemWhatsApp } from '../config/site';

export interface Experiencia {
  slug: string;
  /** Nome do evento, como aparece em destaque. */
  nome: string;
  /** Marca ou produto do Francês naquele evento. */
  marca: string;
  /** Logo em versão clara, para fundo escuro (opcional). */
  logo?: { src: string; w: number; h: number };
  local: string;
  quando: string;
  /** Frase curta que aparece embaixo do nome quando o painel abre. */
  punchline: string;
  /** Uma ou duas linhas para o cartão do portfólio. */
  resumo: string;
  /** Foto de capa (paisagem, alta resolução). */
  capa: string;
  capaAlt: string;
  /** Vídeo curto, mudo, que toca quando o painel abre. Sem vídeo, as fotos de `sequencia` se alternam. */
  video?: string;
  sequencia?: string[];
  /** Cor de acento do evento. */
  cor: string;
  destaque: boolean;
  /** `ativa` tem página própria; `em-breve` aparece no portfólio sem link. */
  status: 'ativa' | 'em-breve';
  whatsapp: OrigemWhatsApp;
}

export const EXPERIENCIAS: Experiencia[] = [
  {
    slug: 'parintins',
    nome: 'Festival de Parintins',
    marca: 'Camarote do Francês',
    logo: { src: '/media/marca/logo-frances-negativo.png', w: 1133, h: 745 },
    local: 'Bumbódromo · Parintins, AM',
    quando: '25 a 27 de junho de 2027',
    punchline: 'Parintins não se assiste. Se vive por dentro.',
    resumo: 'Dois camarotes no nível da arena do Bumbódromo, com hospedagem à beira do lago.',
    capa: '/media/festival/arena-2024.jpg',
    capaAlt: 'Arena do Bumbódromo lotada durante o Festival de Parintins',
    video: '/media/video/reel-arena.mp4',
    cor: '#4d78ff',
    destaque: true,
    status: 'ativa',
    whatsapp: 'hub-parintins',
  },
  {
    slug: 'global-hospitality',
    nome: 'Carnaval do Rio',
    marca: 'Global Hospitality',
    logo: { src: '/media/marca/logo-global-hospitality.png', w: 799, h: 346 },
    local: 'Marquês de Sapucaí · Setor 9',
    quando: 'Carnaval 2027',
    punchline: 'Celebrar é global.',
    resumo: 'O camarote do setor 9 da Sapucaí, com open bar premium e gastronomia de chef.',
    capa: '/media/global/frisa.jpg',
    capaAlt: 'Frisa do Global Hospitality com tapete vermelho, de frente para a avenida',
    sequencia: ['/media/global/frisa.jpg', '/media/global/bar-vermelho.jpg', '/media/global/lounge-dourado.jpg', '/media/global/parede-logo.jpg'],
    cor: '#f2c24f',
    destaque: true,
    status: 'ativa',
    whatsapp: 'hub-global',
  },
  {
    // Fato público (O Globo, 30/01/2026). Página própria ainda não existe: confirmar com o Francês antes de publicar.
    slug: 'feijoada',
    nome: 'Feijoada do Francês',
    marca: 'Feijoada do Francês',
    local: 'Rio de Janeiro',
    quando: '16ª edição em 2026',
    punchline: 'O encontro do Carnaval carioca.',
    resumo: 'A feijoada que o Francês comanda no Carnaval do Rio.',
    capa: '',
    capaAlt: '',
    cor: '#d9a441',
    destaque: false,
    status: 'em-breve',
    whatsapp: 'hub-portfolio',
  },
];

export const DESTAQUES = EXPERIENCIAS.filter((e) => e.destaque);
export const PORTFOLIO = EXPERIENCIAS;
