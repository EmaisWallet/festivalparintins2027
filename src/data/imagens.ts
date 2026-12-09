import { createHash } from 'node:crypto';

/**
 * Fotos do Festival com licença livre, hospedadas no Wikimedia Commons.
 * O site carrega direto do servidor do Wikimedia (tamanhos padrão de miniatura: 500 a 3840 px).
 * Todos os originais têm 2520 px ou mais de largura (conferido em 2026-12-04), então
 * o navegador pode pedir até 3840 px em telas retina sem a miniatura falhar.
 * Créditos exigidos pela licença aparecem na página /creditos.
 */
export interface FotoWM {
  id: string;
  arquivo: string;
  autor: string;
  licenca: string;
  alt: string;
}

const enc = (s: string) => encodeURIComponent(s).replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')');

export const wmUrl = (arquivo: string, largura: 500 | 960 | 1280 | 1920 | 3840) => {
  const fn = arquivo.replace(/ /g, '_');
  const h = createHash('md5').update(fn).digest('hex');
  const e = enc(fn);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${e}/${largura}px-${e}`;
};

export const wmPagina = (arquivo: string) =>
  `https://commons.wikimedia.org/wiki/File:${enc(arquivo.replace(/ /g, '_'))}`;

export const wmSrcset = (arquivo: string) =>
  [500, 960, 1280, 1920, 3840].map((w) => `${wmUrl(arquivo, w as 500)} ${w}w`).join(', ');

const MINC = 'Ministério da Cultura';

export const FOTOS: Record<string, FotoWM> = {
  multidao: { id: 'multidao', arquivo: 'Festival de Parintins (43516000281).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Galera vermelha lotando a arquibancada do Bumbódromo' },
  alegoriaNoite: { id: 'alegoriaNoite', arquivo: 'Festival de Parintins (42611190575).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Alegoria iluminada na arena do Bumbódromo' },
  alegoriaFogo: { id: 'alegoriaFogo', arquivo: 'Festival de Parintins (43515967601).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Alegoria em tons de fogo durante a apresentação' },
  alegoriaFogos: { id: 'alegoriaFogos', arquivo: 'Festival de Parintins (42611186495).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Alegoria com fogos de artifício na arena' },
  barcoRio: { id: 'barcoRio', arquivo: 'Festival de Parintins (42610913635).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Barco navegando no rio a caminho de Parintins' },
  barcoHotel: { id: 'barcoHotel', arquivo: 'Festival de Parintins (41707652930).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Barco ancorado na margem do rio em Parintins' },
  arenaShow: { id: 'arenaShow', arquivo: 'Festival de Parintins (43515619631).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Visão geral da arena com alegorias e brincantes' },
  galeraAzul: { id: 'galeraAzul', arquivo: 'Festival de Parintins (28628446137).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Galera azul do Caprichoso na arquibancada' },
  galeraAzul2: { id: 'galeraAzul2', arquivo: 'Festival de Parintins (29644281128).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Brincantes de verde e azul tomando a arena' },
  aereaRio: { id: 'aereaRio', arquivo: 'Festival de Parintins (43468099932).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Vista aérea de rios e floresta na região de Parintins' },
  galeraVermelha: { id: 'galeraVermelha', arquivo: 'Festival de Parintins (41707235350).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Galera vermelha do Garantido e brincantes na arena' },
  figuraArena: { id: 'figuraArena', arquivo: 'Festival de Parintins (41707237300).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Figura alegórica gigante na arena' },
  cidade: { id: 'cidade', arquivo: 'Parintins Amazonas Brazil.jpg', autor: 'Mário Oliveira / MTur', licenca: 'Domínio público', alt: 'Vista aérea da cidade de Parintins às margens do rio Amazonas' },
  rostoVerde: { id: 'rostoVerde', arquivo: 'Parintins 300612 0617.jpg', autor: 'Alexey Kurilenko', licenca: 'CC BY 2.0', alt: 'Detalhe de alegoria com rosto pintado de verde' },
  rostoSol: { id: 'rostoSol', arquivo: 'Parintins 300612 0619.jpg', autor: 'Alexey Kurilenko', licenca: 'CC BY 2.0', alt: 'Detalhe de alegoria em forma de sol' },
  panorama: { id: 'panorama', arquivo: 'Panorama Festival de Parintins.jpg', autor: 'Alexey Kurilenko', licenca: 'CC BY 2.0', alt: 'Panorama da arena do Bumbódromo durante a apresentação' },
  bumbodromo: { id: 'bumbodromo', arquivo: 'Festival de Parintins no Amazonas.jpg', autor: 'Kelly Farias de Moraes', licenca: 'CC BY-SA 4.0', alt: 'Bumbódromo iluminado à noite' },
  torcidaCaprichoso: { id: 'torcidaCaprichoso', arquivo: 'TORCIDA DO BOI CAPRICHOSO NO FESTIVAL DE PARINTINS NO AMAZONAS, BRASIL.jpg', autor: 'Leandrosnascimento', licenca: 'CC BY-SA 4.0', alt: 'Torcida do Caprichoso com fogos sobre a arquibancada' },
  caprichosoSinhazinha: { id: 'caprichosoSinhazinha', arquivo: 'BOI CAPRICHOSO E SINHAZINHA NO FESTIVAL DE PARINTINS NO AMAZONAS, BRASIL.jpg', autor: 'Leandrosnascimento', licenca: 'CC BY-SA 4.0', alt: 'Boi Caprichoso e a Sinhazinha na arena' },
  caprichoso: { id: 'caprichoso', arquivo: 'Boi Bumbá Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Boi Caprichoso na arena' },
  levantador: { id: 'levantador', arquivo: 'Levantador de Toadas do Boi Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Levantador de toadas do Caprichoso cantando' },
  marujada: { id: 'marujada', arquivo: 'Marujada de Guerra do Boi Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Marujada de Guerra, a percussão do Caprichoso' },
  sinhazinhaAzul: { id: 'sinhazinhaAzul', arquivo: 'Sinhazinha do Boi Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Sinhazinha do Caprichoso de vestido azul e branco' },
  cunhaAzul: { id: 'cunhaAzul', arquivo: 'Cunhã Poranga do Boi Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Cunhã-poranga do Caprichoso com cocar de penas' },
  estandarteAzul: { id: 'estandarteAzul', arquivo: 'Porta Estandarte do Boi Caprichoso.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Porta-estandarte do Caprichoso' },
  caprichosoEvolucao: { id: 'caprichosoEvolucao', arquivo: 'Boi Bumbá Caprichoso em Evolução.jpg', autor: 'Wilson Dantas de Brito Neto', licenca: 'CC BY-SA 4.0', alt: 'Boi Caprichoso em evolução na arena' },
  garantido: { id: 'garantido', arquivo: 'Boi Garantido 2016.jpg', autor: 'Bianca Paiva / Agência Brasil', licenca: 'CC BY 3.0 BR', alt: 'Boi Garantido na arena' },
  garantidoApresentacao: { id: 'garantidoApresentacao', arquivo: 'APRESENTAÇÃO BOI GARANTIDO NO FESTIVAL DE PARINTINS NO AMAZONAS, BRASIL.jpg', autor: 'Leandrosnascimento', licenca: 'CC BY-SA 4.0', alt: 'Apresentação do Garantido na arena' },
  vermelho1: { id: 'vermelho1', arquivo: 'Caravana da Cultura - Parintins (18877055963).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Brincantes de vermelho com a galera ao fundo' },
  vermelho2: { id: 'vermelho2', arquivo: 'Caravana da Cultura - Parintins (18877058533).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Brincante com cocar de penas sob luz vermelha' },
  vermelho3: { id: 'vermelho3', arquivo: 'Caravana da Cultura - Parintins (19502068931).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Arena tomada pelo vermelho' },
  vermelho4: { id: 'vermelho4', arquivo: 'Caravana da Cultura - Parintins (19471792976).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Dançarinos com cocares amarelos e vermelhos' },
  sorriso: { id: 'sorriso', arquivo: 'Caravana da Cultura - Parintins (19491295552).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Brincante sorrindo com cocar de penas brancas' },
  boiBranco: { id: 'boiBranco', arquivo: 'Caravana da Cultura - Parintins (19491298182).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Boi Garantido em close durante a apresentação' },
  fantasiaVermelha: { id: 'fantasiaVermelha', arquivo: 'Caravana da Cultura - Parintins (19497873435).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Brincante com fantasia vermelha e branca' },
  azulArena: { id: 'azulArena', arquivo: 'Caravana da Cultura - Parintins (19471799156).jpg', autor: MINC, licenca: 'CC BY 2.0', alt: 'Tribo com cocares azuis e percussão' },
};

export const lista = Object.values(FOTOS);
