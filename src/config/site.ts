/**
 * Configuração comercial do site.
 * Tudo que muda com frequência (número, mensagens, assinatura) fica aqui.
 */

/**
 * Número de WhatsApp comercial do Francês, só dígitos, com DDI e DDD.
 * Ex.: 5521999999999
 * Se voltar a ter "X" (placeholder), os botões mostram um aviso em vez de abrir o WhatsApp.
 */
export const WHATSAPP_NUMBER = '5521981254099';

export const isWhatsAppConfigured = () => /^\d{12,13}$/.test(WHATSAPP_NUMBER);

/**
 * Saudação padrão. {evento} vem da experiência da página e {interesse} do botão clicado.
 */
export const WHATSAPP_TEMPLATE = 'Olá, Francês! Vi a apresentação {evento} e tenho interesse em {interesse}.';

/** Como cada experiência aparece na mensagem ("Vi a apresentação ..."). */
export const WHATSAPP_EVENTOS = {
  hub: 'da Experiences do Francês',
  parintins: 'do Camarote em Parintins 2027',
  global: 'do Global Hospitality no Carnaval 2027',
  monaco: 'do GP de Mônaco 2027',
  gpsp: 'do GP de São Paulo 2027',
  india: 'do Camarote Índia-Brasil no Carnaval 2028',
  feijoada: 'da Feijoia 2028',
  rioopen: 'do Rio Open 2027',
} as const;
export type EventoWhatsApp = keyof typeof WHATSAPP_EVENTOS;

/**
 * Cada CTA do site tem uma origem: [experiência, interesse]. Ela define o texto da mensagem
 * e vai no fim do texto como referência curta, para o time saber de onde veio o contato.
 */
export const WHATSAPP_ORIGENS = {
  // Hub (página inicial)
  'hub-abertura': ['hub', 'conhecer as experiências'],
  'hub-parintins': ['hub', 'o camarote no Festival de Parintins'],
  'hub-global': ['hub', 'o Global Hospitality no Carnaval do Rio'],
  'hub-monaco': ['hub', 'o fim de semana VIP no GP de Mônaco'],
  'hub-feijoada': ['hub', 'a Feijoia 2028, a feijoada do Carnaval Carioca'],
  'hub-rio-open': ['hub', 'o Rio Open 2027'],
  'hub-portfolio': ['hub', 'conhecer o portfólio completo'],
  'hub-frances': ['hub', 'conversar sobre uma experiência para a minha empresa'],
  'hub-encerramento': ['hub', 'conversar sobre as experiências'],
  'hub-flutuante': ['hub', 'saber mais sobre as experiências'],
  // Global Hospitality (Carnaval do Rio)
  'gh-abertura': ['global', 'conhecer o camarote'],
  'gh-localizacao': ['global', 'saber mais sobre o setor 9'],
  'gh-experiencia': ['global', 'receber convidados no camarote'],
  'gh-marcas': ['global', 'personalizar o camarote para a minha marca'],
  'gh-ativacoes': ['global', 'ativar a minha marca no camarote'],
  'gh-encerramento': ['global', 'conversar sobre o camarote'],
  'gh-flutuante': ['global', 'saber mais sobre o camarote'],
  'hub-india': ['hub', 'o Camarote Índia-Brasil no Carnaval 2028'],
  // Camarote Índia-Brasil (80 anos de relações diplomáticas, Carnaval 2028)
  'in-abertura': ['india', 'receber convidados no Camarote Índia-Brasil'],
  'in-camarote': ['india', 'saber mais sobre o camarote'],
  'in-encerramento': ['india', 'conversar sobre o Camarote Índia-Brasil'],
  'in-flutuante': ['india', 'saber mais sobre o Camarote Índia-Brasil'],
  // Feijoia 2028 (Feijoada do Francês, 18/02/2028)
  'fj-abertura': ['feijoada', 'participar da Feijoia 2028'],
  'fj-encerramento': ['feijoada', 'participar da Feijoia 2028'],
  'fj-flutuante': ['feijoada', 'saber mais sobre a Feijoia 2028'],
  // Rio Open 2027 (tênis, ATP 500, Jockey Club)
  'ro-abertura': ['rioopen', 'viver o Rio Open 2027 com o Francês'],
  'ro-numeros': ['rioopen', 'saber mais sobre o Rio Open 2027'],
  'ro-hospitalidade': ['rioopen', 'conhecer a hospitalidade no Rio Open'],
  'ro-empresas': ['rioopen', 'levar convidados da minha empresa ao Rio Open'],
  'ro-encerramento': ['rioopen', 'conversar sobre o Rio Open 2027'],
  'ro-flutuante': ['rioopen', 'saber mais sobre o Rio Open 2027'],
  // GP de Mônaco
  'mc-abertura': ['monaco', 'garantir lugar no fim de semana VIP'],
  'mc-experiencia': ['monaco', 'saber o que está incluído na experiência'],
  'mc-dias': ['monaco', 'escolher os dias do fim de semana'],
  'mc-frances': ['monaco', 'montar a viagem com a ajuda do Francês'],
  'mc-grupos': ['monaco', 'levar um grupo ou convidados da minha empresa'],
  'mc-encerramento': ['monaco', 'viver o GP de Mônaco'],
  'mc-flutuante': ['monaco', 'saber mais sobre o GP de Mônaco'],
  // GP de São Paulo (Fórmula 1 em Interlagos)
  'hub-gp-sp': ['hub', 'a hospitalidade no GP de São Paulo de Fórmula 1'],
  'hub-calendario': ['hub', 'o calendário de experiências de 2027'],
  'sp-abertura': ['gpsp', 'garantir lugar no GP de São Paulo'],
  'sp-experiencia': ['gpsp', 'saber o que está incluído na hospitalidade'],
  'sp-dias': ['gpsp', 'escolher os dias do fim de semana'],
  'sp-grupos': ['gpsp', 'levar um grupo ou convidados da minha empresa'],
  'sp-encerramento': ['gpsp', 'viver o GP de São Paulo'],
  'sp-flutuante': ['gpsp', 'saber mais sobre o GP de São Paulo'],
  // Parintins
  abertura: ['parintins', 'conhecer os camarotes'],
  'camarote-azul': ['parintins', 'o camarote azul (140 lugares)'],
  'camarote-vermelho': ['parintins', 'o camarote vermelho (80 lugares)'],
  'kwati-pacote': ['parintins', 'o pacote completo (camarote + hospedagem na Kwati)'],
  empresa: ['parintins', 'reservar lugares para a minha empresa'],
  'quiz-caprichoso': ['parintins', 'viver o Festival do lado azul'],
  'quiz-garantido': ['parintins', 'viver o Festival do lado vermelho'],
  'quiz-empate': ['parintins', 'viver o Festival dos dois lados'],
  encerramento: ['parintins', 'conversar sobre os camarotes'],
  flutuante: ['parintins', 'saber mais sobre os camarotes'],
} as const satisfies Record<string, readonly [EventoWhatsApp, string]>;

export type OrigemWhatsApp = keyof typeof WHATSAPP_ORIGENS;

/**
 * Link por vendedor: quem abre o site com ?v=nome recebe "Indicação: nome" na mensagem.
 * O valor fica guardado na sessão do navegador enquanto a pessoa navega.
 */
export const VENDEDOR_PARAM = 'v';

export const ASSINATURA = 'Camarote do Francês';

/** Datas do 60º Festival (g1, 04/11/2026). */
export const EDICAO_TEXTO = '25, 26 e 27 de junho de 2027';
