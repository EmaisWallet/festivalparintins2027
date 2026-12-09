/**
 * Fotos de Mônaco com licença livre (Wikimedia Commons), baixadas e servidas pelo próprio site
 * em public/media/monaco/ (redimensionadas para 2400 px de largura; sem outra alteração).
 * Os créditos exigidos pelas licenças aparecem em /creditos.
 * As fotos do Alexis (edição 2025) e o vídeo são material próprio e não entram aqui.
 */
export interface FotoLocal {
  src: string;
  arquivo: string;
  autor: string;
  licenca: string;
  alt: string;
}

const m = (f: string) => `/media/monaco/${f}`;

export const FOTOS_MONACO = {
  portoCircuito: {
    src: m('porto-circuito.jpg'),
    arquivo: 'Monaco Port and Track.jpg',
    autor: 'Mike Norton',
    licenca: 'CC BY 2.0',
    alt: 'Vista do alto do porto de Mônaco com iates, arquibancadas e o circuito de Fórmula 1',
  },
  portHercule: {
    src: m('port-hercule.jpg'),
    arquivo: "Monaco's Port Hercule.jpg",
    autor: 'Matthiasmullie',
    licenca: 'CC BY-SA 4.0',
    alt: 'Port Hercule cheio de iates, com Monte-Carlo e as montanhas ao fundo',
  },
  curvaDupla: {
    src: m('curva-dupla.jpg'),
    arquivo: 'Rosberg Hamilton - 2016 Monaco GP 2.jpg',
    autor: 'Andrew Locking',
    licenca: 'CC BY 2.0',
    alt: 'Dois carros de Fórmula 1 contornando uma curva nas ruas de Mônaco',
  },
  chuva: {
    src: m('chuva.jpg'),
    arquivo: 'Hamilton - 2016 Monaco GP 03.jpg',
    autor: 'Andrew Locking',
    licenca: 'CC BY 2.0',
    alt: 'Carro de Fórmula 1 levantando água na pista molhada de Mônaco',
  },
  tunel: {
    src: m('tunel.jpg'),
    arquivo: 'Circuit de Monaco - Tunnel (54776967713).jpg',
    autor: 'crash71100',
    licenca: 'CC0 (domínio público)',
    alt: 'O túnel do circuito de Mônaco, com a faixa do Casino de Monte-Carlo na parede',
  },
  iatesTorcida: {
    src: m('iates-torcida.jpg'),
    arquivo: 'Yachts and spectators in the harbour (27912204156).jpg',
    autor: '35mmMan',
    licenca: 'CC BY 2.0',
    alt: 'Convidados assistindo à corrida do deck de iates ancorados no porto',
  },
  arquibancadaPorto: {
    src: m('arquibancada-porto.jpg'),
    arquivo: 'Monaco F1 2023.jpg',
    autor: 'Gabriel Hutchinson Photography',
    licenca: 'CC BY-SA 4.0',
    alt: 'Monte-Carlo vista do alto durante o fim de semana do Grande Prêmio, com o porto e as arquibancadas',
  },
} satisfies Record<string, FotoLocal>;

export const listaMonaco: FotoLocal[] = Object.values(FOTOS_MONACO);
