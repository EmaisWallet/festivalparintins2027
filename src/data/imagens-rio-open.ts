/**
 * Fotos do Rio Open com licença livre (Wikimedia Commons), baixadas e servidas pelo próprio site
 * em public/media/rio-open/ (redimensionadas para 2400 px de largura; sem outra alteração).
 * Os créditos exigidos pelas licenças aparecem em /creditos.
 * O Commons quase não tem fotos do torneio em si: o tênis aparece no vídeo oficial (YouTube) e as
 * fotos mostram o cenário (Jockey Club, Lagoa e Cristo). Trocar pelas fotos oficiais quando chegarem.
 */
import type { FotoLocal } from './imagens-monaco';

const m = (f: string) => `/media/rio-open/${f}`;

export const FOTOS_RIO_OPEN = {
  jockeyLagoa: {
    src: m('jockey-lagoa.jpg'),
    arquivo: 'Jockey Club Brasileiro by Diego Baravelli.jpg',
    autor: 'Diego Baravelli',
    licenca: 'CC BY-SA 4.0',
    alt: 'O Jockey Club Brasileiro visto do alto, entre a Lagoa Rodrigo de Freitas e os morros da Gávea',
  },
  pistaCristo: {
    src: m('pista-cristo.jpg'),
    arquivo: 'A bela pista de grama do Hipódromo da Gávea e ao fundo o Cristo Redentor - Rio de Janeiro. (9060348401).jpg',
    autor: 'Marinelson Almeida',
    licenca: 'CC BY 2.0',
    alt: 'A pista de grama do Jockey Club, na Gávea, com o Cristo Redentor no alto do Corcovado ao fundo',
  },
  lagoaCristo: {
    src: m('lagoa-cristo.jpg'),
    arquivo: 'Lagoa Rodrigo de Freitas do Cristo.JPG',
    autor: 'Fwehrs',
    licenca: 'CC BY-SA 3.0',
    alt: 'A Lagoa Rodrigo de Freitas, Ipanema, Leblon e o Jockey Club vistos do Cristo Redentor, com o mar ao fundo',
  },
} satisfies Record<string, FotoLocal>;

export const listaRioOpen: FotoLocal[] = Object.values(FOTOS_RIO_OPEN);
