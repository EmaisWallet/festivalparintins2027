/**
 * PROPOSTA DE EXEMPLO · empresa fictícia.
 * Mostra o modelo preenchido. Os valores de investimento ficam "sob consulta" até o Francês definir a política de preços.
 */
import type { Proposta } from '../tipos';

const proposta: Proposta = {
  slug: 'solaris-seguros-k7q2',
  codigo: 'EF-2027-000',
  emitidaEm: '2026-12-04',
  validaAte: '2027-01-15',
  status: 'rascunho',

  cliente: {
    nome: 'Solaris Seguros',
    setor: 'Seguros · rede de corretores',
    contato: { nome: 'Marina Albuquerque', cargo: 'Diretora de Canais e Incentivo' },
    ficticio: true,
  },

  evento: 'parintins',
  incluir: { hospedagem: true, espacos: ['azul'] },

  titulo: 'Os 30 melhores do ano, dentro do Festival.',
  subtitulo: 'Viagem de incentivo da campanha Rota Solaris 2027 ao Festival de Parintins, com camarote e hospedagem.',

  carta: [
    'Marina, obrigado pela conversa. Você me contou que a Rota Solaris precisa de um prêmio que os corretores não consigam comprar sozinhos, e que dê vontade de contar para todo mundo na volta.',
    'Parintins é isso. São três noites que quase ninguém vive de dentro, numa ilha no meio do Amazonas, com a arena a poucos metros. Montei esta proposta para que o seu grupo só precise fazer a mala: do aeroporto à última toada, a gente cuida.',
    'Separei duas formas de fazer. Escolha a que encaixa melhor no orçamento da campanha e me chame no WhatsApp para ajustarmos os detalhes.',
  ],

  entendimento: {
    ocasiao: 'Premiação da campanha de vendas Rota Solaris 2027',
    publico: 'Os 30 corretores campeões da campanha e 4 executivos da Solaris',
    convidados: '34 pessoas',
    datas: '24 a 27 de junho de 2027 (quinta a domingo)',
    objetivos: [
      'Premiar os melhores corretores com uma experiência que não se compra sozinho.',
      'Aproximar a diretoria da rede em um ambiente fora do escritório.',
      'Gerar histórias e conteúdo para engajar a campanha de 2028.',
    ],
  },

  jornada: [
    { quando: 'Março', titulo: 'O anúncio', texto: 'A Solaris revela o prêmio aos 30 vencedores: três noites em Parintins.' },
    { quando: 'Quinta', titulo: 'Chegada à ilha', texto: 'Transfer do aeroporto até a Kwati, check-in e o pôr do sol no lago.' },
    { quando: 'Sexta a domingo', titulo: 'As três noites', texto: 'Dias livres na Kwati e, à noite, o camarote azul diante da arena.' },
    { quando: 'Depois', titulo: 'A volta', texto: 'Relatório da viagem com fotos e números para a diretoria e a próxima campanha.' },
  ],

  opcoes: [
    {
      nome: 'Rota completa',
      resumo: 'Camarote e hospedagem num pacote só. O grupo não pensa em nada.',
      recomendada: true,
      itens: [
        '34 lugares no camarote azul nas três noites',
        'Hospedagem na Kwati de quinta a domingo, em suítes duplas',
        'Pensão completa e transfers aeroporto, centro e Bumbódromo',
        'Kit de cada noite: ingresso, camisa de acesso e brindes',
        'Shows do Club na área VIP',
        'Relatório pós-evento',
      ],
      investimento: 'Sob consulta',
      investimentoNota: 'Valor por convidado, três noites',
    },
    {
      nome: 'Só as noites',
      resumo: 'Para quando a Solaris já cuida da viagem e da hospedagem.',
      itens: [
        '34 lugares no camarote azul nas três noites',
        'Buffet completo e open bar',
        'Kit de cada noite: ingresso, camisa de acesso e brindes',
        'Relatório pós-evento',
      ],
      investimento: 'Sob consulta',
      investimentoNota: 'Valor por convidado, três noites',
    },
  ],

  posEvento: [
    'Seleção de fotos das três noites para uso interno da Solaris',
    'Números da viagem: presença por noite e destaques do grupo',
    'Depoimentos dos corretores para a campanha de 2028',
  ],

  proximos: [
    'Escolher o formato e confirmar o número de convidados',
    'Reservar os lugares com o sinal',
    'Enviar a lista de nomes até 30 dias antes da viagem',
  ],

  condicoes: [
    'Proposta válida até 15 de janeiro de 2027, sujeita à disponibilidade de lugares.',
    'Lugares e suítes ficam garantidos após a confirmação da reserva.',
    'Passagens aéreas até Parintins não estão incluídas.',
  ],
};

export default proposta;
