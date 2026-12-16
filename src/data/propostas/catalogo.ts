/**
 * Catálogo de conteúdo dos eventos para as propostas.
 *
 * É daqui que a proposta puxa tudo o que é sobre o evento: fotos, fatos, o que está incluído, espaços e a jornada padrão.
 * Só entra aqui o que já está confirmado (pelo Leonardo/Francês ou por fonte pública, com a fonte anotada).
 * Quando o evento muda (datas, cardápio, capacidade), atualize aqui e todas as propostas novas saem certas.
 */
import type { Passo } from './tipos';

export type SlugEvento = 'parintins' | 'global-hospitality' | 'monaco';

export interface Foto {
  src: string;
  alt: string;
}

export interface Fato {
  valor: string;
  texto: string;
  /** Fonte do dado (veículo e data). Obrigatória para número público. */
  fonte?: string;
}

export interface Espaco {
  id: string;
  nome: string;
  destaque: string;
  texto: string;
  cor?: string;
}

export interface GrupoIncluso {
  titulo: string;
  itens: string[];
}

export interface EventoCatalogo {
  slug: SlugEvento;
  /** Nome da experiência como aparece na proposta. */
  nome: string;
  marca: string;
  assinatura: string;
  local: string;
  datas: string;
  frase: string;
  apresentacao: string;
  /** Tema visual da proposta. */
  tema: 'noite' | 'vinho' | 'riviera';
  logo: { src: string; w: number; h: number };
  capa: Foto;
  galeria: Foto[];
  fatos: Fato[];
  espacos: Espaco[];
  inclusos: GrupoIncluso[];
  /** Olho da página "O que está incluído" ("Em cada noite"). */
  inclusoOlho: string;
  hospedagem?: { nome: string; titulo: string; tituloDestaque: string; texto: string; itens: string[]; fotos: Foto[] };
  /** Oportunidades de marca para empresas (entram com `incluir.ativacoes`). */
  ativacoes?: { titulo: string; tituloDestaque: string; texto: string; itens: string[]; fotos: Foto[] };
  jornadaPadrao: Passo[];
  /** Página pública do evento, para o cliente ver mais. */
  pagina: string;
  /** Aviso sobre a origem das fotos. */
  notaFotos: string;
  /** Só vende o pacote completo (evento + hospedagem): a hospedagem entra sempre e não há opção avulsa. */
  soPacoteCompleto?: boolean;
}

export const CATALOGO: Record<SlugEvento, EventoCatalogo> = {
  parintins: {
    slug: 'parintins',
    nome: 'Festival de Parintins 2027',
    marca: 'Camarote do Francês',
    assinatura: 'Camarote do Francês · Festival de Parintins',
    local: 'Bumbódromo · Parintins, Amazonas',
    datas: '25, 26 e 27 de junho de 2027',
    frase: 'Parintins não se assiste. Se sente na pele.',
    apresentacao:
      'Três noites de duelo entre Caprichoso e Garantido, vistas de dois camarotes no nível da arena do Bumbódromo. O complexo cultural do boi-bumbá é Patrimônio Cultural do Brasil, reconhecido pelo Iphan em 2018.',
    tema: 'noite',
    logo: { src: '/media/marca/logo-frances-negativo.png', w: 1133, h: 745 },
    capa: { src: '/media/festival/arena-2024.jpg', alt: 'Arena do Bumbódromo lotada durante o Festival de Parintins' },
    galeria: [
      { src: '/media/camarote/vista-arena.jpg', alt: 'Vista da arena a partir do camarote' },
      { src: '/media/camarote/buffet.jpg', alt: 'Buffet do camarote com arranjos de helicônias' },
      { src: '/media/camarote/fogos-camarote.jpg', alt: 'Convidados no camarote com fogos ao fundo' },
      { src: '/media/camarote/lounge.jpg', alt: 'Lounge com sofás brancos e plantas no camarote' },
      { src: '/media/camarote/convidados.jpg', alt: 'Convidada se servindo no buffet do camarote' },
      { src: '/media/festival/alegoria-noite.jpg', alt: 'Alegoria iluminada na arena do Bumbódromo' },
    ],
    fatos: [
      { valor: '60ª', texto: 'edição do Festival, de 25 a 27 de junho de 2027', fonte: 'g1 Amazonas, 04/11/2026' },
      { valor: '+120 mil', texto: 'visitantes na ilha em 2025', fonte: 'Governo do Amazonas, via Portal Amazônia, 03/07/2025' },
      { valor: '18 mil', texto: 'pessoas por noite no Bumbódromo, em média, em 2025', fonte: 'Portal Amazônia, 03/07/2025' },
      { valor: '20', texto: 'marcas patrocinadoras e apoiadoras em 2026', fonte: 'Meio & Mensagem, 21/07/2026' },
    ],
    espacos: [
      {
        id: 'azul',
        nome: 'Camarote azul',
        destaque: '140 lugares por noite',
        texto: 'O espaço mais exclusivo, com uma das vistas mais privilegiadas do Bumbódromo.',
        cor: '#4d78ff',
      },
      {
        id: 'vermelho',
        nome: 'Camarote vermelho',
        destaque: '80 lugares por noite',
        texto: 'O mesmo padrão de serviço, num espaço mais reservado.',
        cor: '#ff4d62',
      },
    ],
    inclusos: [
      { titulo: 'Buffet completo', itens: ['Mesa de frios', 'Pratos principais', 'Sobremesas', 'Caldos ao longo da noite'] },
      {
        titulo: 'Open bar',
        itens: ['Cerveja', 'Whisky', 'Vodka', 'Champagne', 'Gin', 'Drinks especiais', 'Energético, refrigerante e água'],
      },
      { titulo: 'Kit de cada noite', itens: ['Ingresso e camisa de acesso para cada noite', 'Toalhas refrescantes', 'Brindes'] },
    ],
    inclusoOlho: 'Em cada noite',
    hospedagem: {
      nome: 'Kwati River Club',
      titulo: 'À beira do lago,',
      tituloDestaque: 'o tempo passa diferente.',
      texto: 'Um river club à beira do Lago Macurany, com piscina, deck, spa e gastronomia.',
      itens: [
        'Suíte dupla com cama queen, de quinta a domingo',
        'Pensão completa: café, almoço e jantar',
        'Transfer aeroporto–Kwati e Kwati–Bumbódromo',
        'Van para o centro a cada 20 min, das 11h às 18h40',
        'Arrumação do quarto duas vezes ao dia',
        'Shows do Club na área VIP, todos os dias',
        'Spa, salão de beleza, yoga e bike',
        'Quadras de tênis, beach tênis e futevôlei',
      ],
      fotos: [
        { src: '/media/kwati/kwati-01.jpg', alt: 'Piscina de borda infinita diante do prédio de vidro da Kwati' },
        { src: '/media/kwati/kwati-11.jpg', alt: 'Pôr do sol refletido na piscina de borda infinita' },
        { src: '/media/kwati/kwati-08.jpg', alt: 'Suíte com cama queen e luminárias pendentes' },
        { src: '/media/kwati/kwati-02.jpg', alt: 'Varanda com rede sob pergolado de madeira' },
      ],
    },
    jornadaPadrao: [
      { quando: 'Chegada', titulo: 'Do aeroporto ao lago', texto: 'Transfer do aeroporto até a Kwati e check-in na suíte.' },
      { quando: 'O dia', titulo: 'Ritmo de ilha', texto: 'Piscina, deck à beira do lago e van para o centro a cada 20 minutos.' },
      { quando: 'A noite', titulo: 'A arena à frente', texto: 'Transfer ao Bumbódromo, buffet, open bar e o duelo dos bois.' },
      { quando: 'Depois', titulo: 'A noite continua', texto: 'Shows do Club na área VIP, todos os dias.' },
    ],
    pagina: '/parintins',
    notaFotos: 'Fotos de edições anteriores do camarote e da Kwati.',
    // Regra do Francês (09/12/2026): em Parintins só se vende o pacote completo, ingresso + hospedagem.
    soPacoteCompleto: true,
  },

  'global-hospitality': {
    slug: 'global-hospitality',
    nome: 'Carnaval do Rio 2027',
    marca: 'Global Hospitality',
    assinatura: 'Global Hospitality · Marquês de Sapucaí, setor 9',
    local: 'Marquês de Sapucaí · Setor 9 · Rio de Janeiro',
    datas: 'Carnaval 2027',
    frase: 'Celebrar é global.',
    apresentacao:
      'O camarote do setor 9, no lado ímpar da Sapucaí, com uma das maiores frisas da avenida, open bar premium e cozinha de chef a noite toda.',
    tema: 'vinho',
    logo: { src: '/media/marca/logo-global-hospitality.png', w: 799, h: 346 },
    capa: { src: '/media/global/parede-logo.jpg', alt: 'Parede com o logo do Global Hospitality' },
    galeria: [
      { src: '/media/global/frisa.jpg', alt: 'Frisa com tapete vermelho de frente para a pista' },
      { src: '/media/global/lounge-dourado.jpg', alt: 'Lounge com sofá dourado e a arquibancada ao fundo' },
      { src: '/media/global/bar-vermelho.jpg', alt: 'Bar com balcão iluminado em vermelho' },
      { src: '/media/global/lagosta.jpg', alt: 'Lagosta servida no buffet' },
      { src: '/media/global/espaco-marca.jpg', alt: 'Espaço exclusivo de uma empresa dentro do camarote' },
      { src: '/media/global/champagne-balde.jpg', alt: 'Garrafas de champagne no balde de gelo' },
    ],
    fatos: [
      { valor: '16 anos', texto: 'de atuação em marketing promocional, live marketing e eventos corporativos' },
      { valor: '+30 anos', texto: 'de experiência no Carnaval, pela liderança do CEO' },
      { valor: 'R$ 6,5 bi', texto: 'movimentados pelo Carnaval do Rio em 2025, recorde de turistas', fonte: 'Portal do Turismo do Governo do Estado do Rio' },
    ],
    espacos: [
      { id: 'frisa', nome: 'Frisas', destaque: 'De frente para a pista', texto: 'Uma das maiores frisas da avenida, de frente para a passagem das escolas.' },
      { id: 'terreo', nome: 'Térreo', destaque: 'Bares e convivência', texto: 'Bares e ambientes de convivência, com a identidade do camarote em cada detalhe.' },
      { id: 'marca', nome: 'Espaço exclusivo', destaque: 'Com a sua marca', texto: 'Ambiente reservado com a marca da empresa, para receber os seus convidados.' },
    ],
    inclusos: [
      {
        titulo: 'Open bar premium',
        itens: ['Champagne francesa', 'Whisky 21 anos', 'Vodka e gin importados', 'Drinks variados', 'Chopp infinito', 'Energético, refrigerantes e águas'],
      },
      {
        titulo: 'Premium catering',
        itens: ['Buffet frio permanente', 'Coquetel volante', 'Menu degustação de chef, 8 opções por dia', 'Culinária japonesa', 'Sobremesas'],
      },
      { titulo: 'Chegada', itens: ['Meeting point exclusivo', 'Camiseta customizada no local', 'Transporte do camarote'] },
    ],
    inclusoOlho: 'Em cada noite',
    // Slide "Para empresas" da apresentação Global Hospitality 2027 (Leonardo, 09/12/2026).
    ativacoes: {
      titulo: 'A sua marca',
      tituloDestaque: 'no maior espetáculo da Terra.',
      texto:
        'Além dos ingressos para endomarketing, networking e relacionamento, o camarote abre espaço para a empresa apresentar produtos e serviços a um público selecionado, de alto poder aquisitivo.',
      itens: [
        'Sampling no credenciamento',
        'Logomarca nas camisas e pulseiras dos convidados',
        'Plotagem das vans e dos ônibus dos traslados',
        'Naming rights da fachada monumental do camarote',
        'Anúncios no LED interno e nas 10 TVs do camarote',
        'Coluna envelopada do camarote',
        'Publicidade em produtos',
        'Marketing de influência com influenciadores',
      ],
      fotos: [
        { src: '/media/global/espaco-marca-bar.jpg', alt: 'Bar personalizado com a marca de uma empresa no camarote' },
        { src: '/media/global/ativacao-painel.jpg', alt: 'Painel de ativação de marca no camarote' },
        { src: '/media/global/customizacao-1.jpg', alt: 'Convidados customizando camisetas no meeting point' },
      ],
    },
    jornadaPadrao: [
      { quando: 'Antes', titulo: 'Meeting point', texto: 'Os convidados se encontram, customizam a camiseta e seguem juntos para a avenida.' },
      { quando: 'Chegada', titulo: 'Setor 9', texto: 'Recepção no camarote, com open bar e buffet desde o primeiro minuto.' },
      { quando: 'A noite', titulo: 'A avenida', texto: 'Frisas de frente para a pista e menu degustação ao longo dos desfiles.' },
      { quando: 'Depois', titulo: 'O relatório', texto: 'Fotos e números da noite reunidos para a empresa.' },
    ],
    pagina: '/global-hospitality',
    notaFotos: 'Fotos da apresentação Global Hospitality 2027.',
  },

  monaco: {
    slug: 'monaco',
    nome: 'GP de Mônaco 2027',
    marca: 'Fim de semana VIP em Mônaco',
    assinatura: 'Experiences do Francês · Grande Prêmio de Mônaco',
    local: 'Monte-Carlo · Principado de Mônaco',
    datas: '4, 5 e 6 de junho de 2027',
    frase: 'A velocidade encontra a Riviera.',
    apresentacao:
      'Um espaço único, selecionado pelo Francês, com vista privilegiada para o circuito e para a cidade de Mônaco, comidas e bebidas divinas, glamour e muita festa. Em 2027, Mônaco recebe pela primeira vez uma corrida sprint.',
    tema: 'riviera',
    logo: { src: '/media/marca/logo-frances-negativo.png', w: 1133, h: 745 },
    capa: { src: '/media/monaco/porto-circuito.jpg', alt: 'Circuito de Mônaco ao lado do porto, com iates e prédios da cidade' },
    galeria: [
      { src: '/media/monaco/terraco-cassino.jpg', alt: 'Convidados no terraço da Casino Square durante o Grande Prêmio' },
      { src: '/media/monaco/curva-dupla.jpg', alt: 'Carros de Fórmula 1 numa curva do circuito de Mônaco' },
      { src: '/media/monaco/iates-torcida.jpg', alt: 'Iates e torcida no porto de Mônaco durante a corrida' },
      { src: '/media/monaco/mesa-terraco.jpg', alt: 'Terraço com mesas postas e o mar de Mônaco ao fundo' },
      { src: '/media/monaco/credenciais.jpg', alt: 'Credenciais do Grande Prêmio de Mônaco sobre uma mesa' },
      { src: '/media/monaco/convidados-cassino.jpg', alt: 'Alexis de Vaulx e uma convidada com o Cassino de Monte-Carlo ao fundo' },
    ],
    fatos: [
      { valor: '1ª', texto: 'corrida sprint da história de Mônaco, em 2027', fonte: 'Autosport, calendário 2027 da F1' },
      { valor: '3 dias', texto: 'de pista: treinos, sprint, classificação e o Grande Prêmio' },
      { valor: '24 anos', texto: 'do Francês vivendo pela Côte d’Azur' },
      { valor: 'Desde 2010', texto: 'Alexis de Vaulx é Embaixador da Côte d’Azur no Brasil' },
    ],
    espacos: [
      {
        id: 'espaco',
        nome: 'Espaço selecionado pelo Francês',
        destaque: 'Vista para o circuito e a cidade',
        texto: 'Um lugar escolhido a dedo para ver a corrida e viver o clima de Monte-Carlo, do primeiro treino à bandeirada.',
      },
    ],
    inclusos: [
      { titulo: 'Vista privilegiada', itens: ['Espaço com vista para o circuito e a cidade', 'Acesso nos dias escolhidos'] },
      { titulo: 'Gastronomia e bar', itens: ['Comidas e bebidas à altura da Riviera', 'Do primeiro treino à bandeirada final'] },
      { titulo: 'O anfitrião', itens: ['O Francês cuida dos detalhes e recebe cada convidado', 'Conversa direta pelo WhatsApp, do convite ao brinde de domingo'] },
    ],
    inclusoOlho: 'No fim de semana',
    jornadaPadrao: [
      { quando: 'Sexta, 4 de junho', titulo: 'Os motores acordam', texto: 'Treino livre e a classificação para a corrida sprint.' },
      { quando: 'Sábado, 5 de junho', titulo: 'Sprint e classificação', texto: 'A primeira sprint de Mônaco e a disputa pelo grid de domingo.' },
      { quando: 'Domingo, 6 de junho', titulo: 'O Grande Prêmio', texto: 'A corrida mais glamourosa do calendário, nas ruas de Monte-Carlo.' },
      { quando: 'Depois', titulo: 'O relatório', texto: 'Fotos e destaques do fim de semana reunidos para o grupo.' },
    ],
    pagina: '/monaco',
    notaFotos: 'Fotos do Francês com convidados no Grande Prêmio de 2025 e do circuito (Wikimedia Commons).',
  },
};
