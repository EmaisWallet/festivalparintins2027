/**
 * Modelo de dados de uma proposta comercial da Experiences do Francês.
 *
 * Cada proposta é um arquivo em src/data/propostas/clientes/<slug>.ts que exporta `default` com este formato.
 * A página fica em /propostas/<slug> e imprime em PDF (A4 deitado, uma seção por página).
 *
 * Regra de ouro: tudo que é sobre o EVENTO vem do catálogo (catalogo.ts), que só tem fatos confirmados.
 * A proposta escreve apenas o que é sobre o CLIENTE (objetivo, público, jornada personalizada, opções).
 */
import type { SlugEvento } from './catalogo';

export interface Passo {
  /** Rótulo curto do momento: "Março", "Dia 1", "Depois". */
  quando: string;
  titulo: string;
  texto: string;
}

export interface Opcao {
  nome: string;
  /** Uma frase sobre para quem/por que esta opção. */
  resumo: string;
  itens: string[];
  recomendada?: boolean;
  /**
   * Valor exibido na página de investimento. Texto livre ("R$ 000.000,00").
   * Vazio = "A definir" (o slide já sai pronto, com o valor em aberto).
   */
  investimento?: string;
  /** Observação abaixo do valor ("por convidado, 3 noites"). */
  investimentoNota?: string;
}

export interface Proposta {
  /** Parte final da URL. Use nome-do-cliente + 4 caracteres aleatórios, para o link não ser adivinhável. */
  slug: string;
  /** Código interno: EF-AAAA-NNN. */
  codigo: string;
  /** Data de emissão e validade, em AAAA-MM-DD. */
  emitidaEm: string;
  validaAte: string;
  /** `rascunho` mostra uma faixa de aviso na página. */
  status: 'rascunho' | 'enviada';

  cliente: {
    nome: string;
    setor: string;
    /** Logo do cliente (opcional), em public/media/clientes/. Sem logo, o nome aparece em texto. */
    logo?: { src: string; w: number; h: number };
    contato: { nome: string; cargo: string };
    /** Marca a proposta como exemplo, com empresa inventada. */
    ficticio?: boolean;
  };

  /** Qual experiência do catálogo. Puxa fotos, fatos, inclusos e jornada padrão. */
  evento: SlugEvento;
  /** Partes do catálogo que entram (ex.: hospedagem só se o pacote tiver; ativações de marca, onde o evento tiver). */
  incluir: { hospedagem?: boolean; espacos?: string[]; ativacoes?: boolean };

  /** Título da capa: a ideia da proposta em uma frase. */
  titulo: string;
  /** Subtítulo da capa. */
  subtitulo: string;

  /** Carta do Francês: 2 a 4 parágrafos curtos, em primeira pessoa. */
  carta: string[];

  /** O que entendemos do briefing. */
  entendimento: {
    ocasiao: string;
    publico: string;
    convidados: string;
    datas: string;
    /** 3 a 4 objetivos, cada um em uma frase. */
    objetivos: string[];
  };

  /** Jornada do convidado, do convite ao pós-evento. Sem isso, usa a jornada padrão do catálogo. */
  jornada?: Passo[];

  /** Formatos/opções da proposta (1 a 3). */
  opcoes: Opcao[];

  /**
   * Página de investimento. Sai sempre; cada formato mostra o valor ou "A definir".
   * `variaveis` lista o que muda o valor (convidados, noites, personalização...).
   */
  investimento?: { variaveis: string[]; nota?: string };

  /** O que entregamos depois do evento. */
  posEvento: string[];

  /** Próximos passos para fechar. */
  proximos: string[];
  /** Condições gerais (validade, reserva, pagamento). */
  condicoes: string[];
}
