/**
 * Configuração comercial do site.
 * Tudo que muda com frequência (número, mensagens, assinatura) fica aqui.
 */

/**
 * Número de WhatsApp comercial do Francês, só dígitos, com DDI e DDD.
 * Ex.: 5521999999999
 * PLACEHOLDER: enquanto estiver com "X", os botões mostram um aviso em vez de abrir o WhatsApp.
 */
export const WHATSAPP_NUMBER = '55XXXXXXXXXXX';

export const isWhatsAppConfigured = () => /^\d{12,13}$/.test(WHATSAPP_NUMBER);

/** Saudação padrão. {interesse} é trocado pelo interesse da seção. */
export const WHATSAPP_TEMPLATE =
  'Olá, Francês! Vi a apresentação do Camarote em Parintins 2027 e tenho interesse em {interesse}.';

/**
 * Cada CTA do site tem uma origem. Ela define o interesse escrito na mensagem
 * e vai no fim do texto como referência curta, para o time saber de onde veio o contato.
 */
export const WHATSAPP_ORIGENS = {
  abertura: 'conhecer os camarotes',
  'camarote-azul': 'o camarote azul (140 lugares)',
  'camarote-vermelho': 'o camarote vermelho (80 lugares)',
  'kwati-pacote': 'o pacote camarote + hospedagem na Kwati',
  'kwati-avulso': 'a hospedagem na Kwati',
  empresa: 'reservar lugares para a minha empresa',
  'quiz-caprichoso': 'viver o Festival do lado azul',
  'quiz-garantido': 'viver o Festival do lado vermelho',
  'quiz-empate': 'viver o Festival dos dois lados',
  encerramento: 'conversar sobre os camarotes',
  flutuante: 'saber mais sobre os camarotes',
} as const;

export type OrigemWhatsApp = keyof typeof WHATSAPP_ORIGENS;

/**
 * Link por vendedor: quem abre o site com ?v=nome recebe "Indicação: nome" na mensagem.
 * O valor fica guardado na sessão do navegador enquanto a pessoa navega.
 */
export const VENDEDOR_PARAM = 'v';

export const ASSINATURA = 'Camarote do Francês em parceria com Amazon Best';

/** Datas oficiais de 2027 ainda não confirmadas: o site diz só o mês. */
export const EDICAO_TEXTO = 'Junho de 2027';
