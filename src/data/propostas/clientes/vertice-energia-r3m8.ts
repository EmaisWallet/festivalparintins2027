/**
 * PROPOSTA DE EXEMPLO · empresa fictícia.
 * Carnaval do Rio (Global Hospitality): relacionamento com clientes + marca no camarote.
 * Valores em aberto ("A definir") até o Francês fechar com o cliente.
 */
import type { Proposta } from '../tipos';

const proposta: Proposta = {
  slug: 'vertice-energia-r3m8',
  codigo: 'EF-2027-001',
  emitidaEm: '2026-12-09',
  validaAte: '2027-01-08',
  status: 'rascunho',

  cliente: {
    nome: 'Vértice Energia',
    setor: 'Energia · clientes corporativos',
    contato: { nome: 'Rafael Monteiro', cargo: 'Diretor de Marketing e Relacionamento' },
    ficticio: true,
  },

  evento: 'global-hospitality',
  incluir: { espacos: ['frisa', 'marca'], ativacoes: true },

  titulo: 'Os maiores clientes do ano, na melhor vista da Sapucaí.',
  subtitulo: 'Relacionamento com clientes e presença de marca no camarote Global Hospitality, setor 9, no Carnaval 2027.',

  carta: [
    'Rafael, obrigado pela conversa. Você quer agradecer aos clientes que mais cresceram com a Vértice em 2026 e, ao mesmo tempo, mostrar a marca para quem decide compras de energia no Brasil.',
    'O Carnaval do Rio faz as duas coisas numa noite só. No setor 9, os seus convidados têm a avenida de frente, open bar premium e cozinha de chef, e a Vértice ganha um espaço com a própria marca para receber cada um deles.',
    'Montei dois formatos. Os valores ficam em aberto até fecharmos juntos o número de convidados, as noites e o quanto de marca a Vértice quer no camarote.',
  ],

  entendimento: {
    ocasiao: 'Relacionamento com os principais clientes corporativos',
    publico: 'Diretores de compras e de operações de 25 clientes, com acompanhante',
    convidados: '50 pessoas',
    datas: 'Noites de desfile do Grupo Especial, Carnaval 2027 (a definir)',
    objetivos: [
      'Agradecer aos clientes que mais cresceram com a Vértice em 2026.',
      'Dar à diretoria tempo de conversa com cada cliente, fora da mesa de negociação.',
      'Mostrar a marca da Vértice para um público de alto poder de decisão.',
    ],
  },

  jornada: [
    { quando: 'Janeiro', titulo: 'O convite', texto: 'Cada cliente recebe o convite da Vértice para a noite na Sapucaí.' },
    { quando: 'Antes', titulo: 'Meeting point', texto: 'Encontro do grupo, camiseta customizada e transporte até o camarote.' },
    { quando: 'A noite', titulo: 'Setor 9', texto: 'Frisa de frente para a pista e o espaço com a marca da Vértice para receber os clientes.' },
    { quando: 'Depois', titulo: 'O relatório', texto: 'Fotos, presença e destaques da noite para o time comercial dar sequência.' },
  ],

  opcoes: [
    {
      nome: 'Camarote com a marca',
      resumo: 'Os convidados no camarote e a Vértice presente em cada detalhe.',
      recomendada: true,
      itens: [
        '50 convidados no camarote',
        'Espaço exclusivo com a marca da Vértice',
        'Logomarca nas camisas e pulseiras dos convidados',
        'Anúncios no LED interno e nas TVs do camarote',
        'Open bar premium e premium catering',
        'Meeting point e transporte',
        'Relatório pós-evento',
      ],
      investimentoNota: 'Valor total para o grupo',
    },
    {
      nome: 'Só os convidados',
      resumo: 'Para receber os clientes sem ação de marca.',
      itens: ['50 convidados no camarote', 'Open bar premium e premium catering', 'Meeting point e transporte', 'Relatório pós-evento'],
      investimentoNota: 'Valor por convidado, por noite',
    },
  ],

  investimento: {
    variaveis: ['Número de convidados', 'Quantas noites de desfile', 'Ativações de marca escolhidas', 'Espaço exclusivo ou lugares no camarote'],
    nota: 'Os valores são fechados com o Francês a partir do formato e das ativações escolhidas.',
  },

  posEvento: [
    'Seleção de fotos da noite com os clientes',
    'Presença e destaques do grupo',
    'Registro das ativações de marca no camarote',
  ],

  proximos: ['Escolher o formato e as ativações', 'Confirmar noites e número de convidados', 'Reservar o espaço com o sinal'],

  condicoes: [
    'Proposta válida até 8 de janeiro de 2027, sujeita à disponibilidade.',
    'Ativações de marca dependem de aprovação de arte e prazo de produção.',
    'Condições comerciais a combinar com o Francês.',
  ],
};

export default proposta;
