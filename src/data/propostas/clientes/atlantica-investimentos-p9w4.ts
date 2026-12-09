/**
 * PROPOSTA DE EXEMPLO · empresa fictícia.
 * GP de Mônaco 2027: fim de semana VIP para clientes de alta renda.
 * Valores em aberto ("A definir"). Hospedagem e passagens não fazem parte do que já está confirmado.
 */
import type { Proposta } from '../tipos';

const proposta: Proposta = {
  slug: 'atlantica-investimentos-p9w4',
  codigo: 'EF-2027-002',
  emitidaEm: '2026-12-09',
  validaAte: '2027-02-26',
  status: 'rascunho',

  cliente: {
    nome: 'Atlântica Investimentos',
    setor: 'Gestão de patrimônio · private banking',
    contato: { nome: 'Helena Prado', cargo: 'Head de Clientes Private' },
    ficticio: true,
  },

  evento: 'monaco',
  incluir: {},

  titulo: 'Doze clientes, um fim de semana em Monte-Carlo.',
  subtitulo: 'O Grande Prêmio de Mônaco 2027 com o Francês, para os clientes private da Atlântica.',

  carta: [
    'Helena, obrigado pela conversa. A Atlântica quer um presente à altura dos clientes que confiam o patrimônio a vocês, algo que eles não conseguiriam montar sozinhos.',
    'Mônaco em junho é isso. Vivi 24 anos pela Côte d’Azur e escolhi um espaço com vista para o circuito e para a cidade, onde o seu grupo vê a corrida, come e bebe muito bem e vive o glamour de Monte-Carlo.',
    'Montei dois formatos. Os valores ficam em aberto até fecharmos o tamanho do grupo e os dias.',
  ],

  entendimento: {
    ocasiao: 'Experiência exclusiva para os principais clientes private',
    publico: '12 clientes com acompanhante e 2 sócios da Atlântica',
    convidados: '26 pessoas',
    datas: '4, 5 e 6 de junho de 2027',
    objetivos: [
      'Retribuir a confiança dos maiores clientes com uma experiência rara.',
      'Dar aos sócios tempo de convivência com cada cliente.',
      'Reforçar a Atlântica como a casa que abre portas no mundo.',
    ],
  },

  opcoes: [
    {
      nome: 'Os três dias',
      resumo: 'Treinos, sprint e o Grande Prêmio, de sexta a domingo.',
      recomendada: true,
      itens: [
        'Espaço com vista para o circuito e a cidade nos três dias',
        'Comidas e bebidas do primeiro treino à bandeirada',
        'Recepção do grupo pelo Francês',
        'Relatório pós-evento',
      ],
      investimentoNota: 'Valor por convidado, três dias',
    },
    {
      nome: 'Sábado e domingo',
      resumo: 'A sprint e o Grande Prêmio, para quem chega no fim de semana.',
      itens: ['Espaço com vista para o circuito e a cidade no sábado e no domingo', 'Comidas e bebidas nos dois dias', 'Recepção do grupo pelo Francês', 'Relatório pós-evento'],
      investimentoNota: 'Valor por convidado, dois dias',
    },
  ],

  investimento: {
    variaveis: ['Número de convidados', 'Dias escolhidos', 'Hospedagem e traslados, se a Atlântica quiser incluir'],
    nota: 'Os valores são fechados com o Francês a partir do grupo e dos dias.',
  },

  posEvento: ['Seleção de fotos do fim de semana', 'Destaques do grupo em cada dia', 'Registro para a comunicação com os clientes private'],

  proximos: ['Escolher o formato e os dias', 'Confirmar o número de convidados', 'Reservar os lugares com o sinal'],

  condicoes: [
    'Proposta válida até 26 de fevereiro de 2027, sujeita à disponibilidade.',
    'Passagens aéreas e hospedagem não estão incluídas nesta versão.',
    'Condições comerciais a combinar com o Francês.',
  ],
};

export default proposta;
