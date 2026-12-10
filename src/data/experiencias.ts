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
  local: string;
  quando: string;
  /** Datas para ordenar o calendário (AAAA-MM-DD). `fim` é opcional. */
  inicio?: string;
  fim?: string;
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
    local: 'Bumbódromo · Parintins, AM',
    quando: '25 a 27 de junho de 2027',
    punchline: 'Parintins não se assiste. Se sente na pele.',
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
    slug: 'monaco',
    nome: 'GP de Mônaco',
    marca: 'Fórmula 1 · Fim de semana VIP',
    local: 'Monte-Carlo · Mônaco',
    quando: '4 a 6 de junho de 2027',
    punchline: 'Velocidade, glamour e a Riviera aos seus pés.',
    resumo: 'Um fim de semana VIP com vista para o circuito e a cidade, comidas e bebidas divinas e muita festa.',
    capa: '/media/monaco/porto-circuito.jpg',
    capaAlt: 'Vista do alto do porto de Mônaco com iates, arquibancadas e o circuito de Fórmula 1',
    sequencia: ['/media/monaco/porto-circuito.jpg', '/media/monaco/curva-dupla.jpg', '/media/monaco/convidados-cassino.jpg', '/media/monaco/iates-torcida.jpg'],
    cor: '#e4343c',
    destaque: true,
    status: 'ativa',
    whatsapp: 'hub-monaco',
  },
  {
    // Fica só no "Portfólio completo" (pedido do Francês, dez/2026): sem destaque na vitrine.
    slug: 'india-brasil',
    nome: 'Camarote Índia-Brasil',
    marca: 'Global Hospitality · 80 anos Brasil–Índia',
    local: 'Marquês de Sapucaí · Setor 9',
    quando: 'Carnaval 2028',
    punchline: '80 anos de amizade, celebrados na Sapucaí.',
    resumo: 'Os 80 anos de relações diplomáticas entre Brasil e Índia celebrados num espaço exclusivo do Global Hospitality.',
    capa: '/media/india/hero-party.jpg',
    capaAlt: 'Convidados com trajes indianos e brasileiros aplaudindo o desfile no camarote',
    cor: '#ff9933',
    destaque: false,
    status: 'ativa',
    whatsapp: 'hub-india',
  },
];

/**
 * Experiências fora do ar, guardadas para voltar. Não aparecem no site.
 * Feijoia 2027: não acontece em 2027 por força maior (Leonardo, 10/12/2026). Pode voltar em 2028
 * ou numa edição especial. Página guardada em src/pages/_feijoada (ver LEIA-ME.md lá).
 * Rio Open 2027: página pronta (sem os entregáveis de hospitalidade), mas o Francês pediu para deixar
 * fora do site (Leonardo, 10/12/2026). Guardada em src/pages/_rio-open (ver LEIA-ME.md lá).
 */
export const EXPERIENCIAS_ARQUIVADAS: Experiencia[] = [
  {
    slug: 'rio-open',
    nome: 'Rio Open 2027',
    marca: 'Tênis · ATP 500',
    local: 'Jockey Club Brasileiro · Gávea, Rio',
    quando: '13 a 21 de fevereiro de 2027',
    inicio: '2027-02-13',
    fim: '2027-02-21',
    punchline: 'O Rio entra em quadra.',
    resumo: 'O único ATP 500 da América do Sul, no saibro do Jockey Club, entre a Lagoa e o Cristo.',
    capa: '/media/rio-open/jockey-lagoa.jpg',
    capaAlt: 'O Jockey Club Brasileiro visto do alto, entre a Lagoa Rodrigo de Freitas e os morros da Gávea',
    cor: '#e0703a',
    destaque: false,
    status: 'ativa',
    whatsapp: 'hub-rio-open',
  },
  {
    slug: 'feijoada',
    nome: 'Feijoia 2027',
    marca: 'Feijoada do Francês',
    local: 'Hotel Nacional · São Conrado, Rio',
    quando: '23 de janeiro de 2027',
    punchline: 'A feijoada do Carnaval Carioca.',
    resumo: 'Uma tarde de samba, feijoada e Carnaval no Hotel Nacional, em São Conrado.',
    capa: '/media/feijoada/samba.jpg',
    capaAlt: 'Passistas e mestre-sala sambando na Feijoada do Francês',
    cor: '#f2a33a',
    destaque: false,
    status: 'ativa',
    whatsapp: 'hub-feijoada',
  },
];

export const DESTAQUES = EXPERIENCIAS.filter((e) => e.destaque);
export const PORTFOLIO = EXPERIENCIAS;
