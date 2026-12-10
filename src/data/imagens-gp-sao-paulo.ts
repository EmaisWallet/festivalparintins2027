/**
 * Fotos do GP de São Paulo com licença livre, carregadas direto do Wikimedia Commons (como as de Parintins).
 * Créditos exigidos pelas licenças aparecem em /creditos.
 * As fotos e os vídeos dos convidados em Interlagos (public/media/gp-sao-paulo) são quadros do vídeo de
 * divulgação recebido em dez/2026, sem a assinatura final nem logos do fornecedor.
 */
import type { FotoWM } from './imagens';

export const GP_SP_FOTOS = {
  aereaGp: {
    id: 'aereaGp',
    arquivo: 'Grande Prêmio São Paulo de Fórmula 1 (52497080967).jpg',
    autor: 'Beto Issa / Governo do Estado de São Paulo',
    licenca: 'CC BY 2.0',
    alt: 'Vista aérea do Autódromo de Interlagos lotado no fim de semana do Grande Prêmio',
  },
  aereaPista: {
    id: 'aereaPista',
    arquivo: 'Vista aérea del Autódromo José Carlos Pace 05.jpg',
    autor: 'ProtoplasmaKid',
    licenca: 'CC BY-SA 4.0',
    alt: 'O traçado de Interlagos visto do alto, entre os bairros da Zona Sul de São Paulo',
  },
} satisfies Record<string, FotoWM>;

export const listaGpSp: FotoWM[] = Object.values(GP_SP_FOTOS);
