// Modelo de dados pensado para vários clientes (workspaces) desde o início.
// Hoje roda com um arquivo JSON local; ao ir ao ar, o mesmo formato vira tabelas
// num banco (ex.: Postgres/Supabase), uma linha por registro, sempre com workspaceId.

export type Rede = "instagram" | "linkedin";
export type Papel = "admin" | "aprovador" | "colaborador" | "leitor";

export interface Usuario {
  id: string;
  nome: string;
  papel: Papel;
  funcao: string;
  // Acesso próprio ao Bastidor (opcional). A senha nunca fica guardada: só o hash (scrypt).
  login?: string;
  senhaHash?: string;
  acessoCriadoEm?: string;
}

export interface Medicao {
  data: string; // ISO yyyy-mm-dd
  seguidores: number;
  posts?: number;
  fonte: string; // de onde veio o número (nunca inventado)
}

export interface Perfil {
  id: string;
  rede: Rede;
  handle: string;
  tipo: "pessoal" | "marca";
  status: "ativo" | "proposto" | "a-criar";
  observacao?: string;
  medicoes: Medicao[];
}

export type StatusPeca = "rascunho" | "em-aprovacao" | "aprovada" | "ajustes" | "agendada" | "publicada" | "arquivada" | "congelada";

export interface Arquivo {
  tipo: "imagem" | "video" | "pdf";
  src: string;
  poster?: string;
  rotulo?: string;
}

export interface EventoHistorico {
  em: string; // ISO
  por: string; // nome
  acao: string; // ex.: "Criada", "Aprovada", "Ajuste pedido"
  nota?: string;
  // Só em "Ajuste aplicado": a que pedido se refere (data ISO do "Ajuste pedido") e como foi lido.
  ref?: string;
  interpretacao?: string;
}

export interface Peca {
  id: string;
  titulo: string;
  rede: Rede;
  formato: "carrossel" | "reel" | "documento" | "imagem" | "story";
  formatoDetalhe: string;
  leva?: string; // id da leva de produção (ver Workspace.levas)
  grupo?: string; // opções do mesmo post: podem dividir a mesma foto sem contar como repetida
  prioridade?: number; // menor = primeiro na fila de aprovação e no topo do Mural
  evento: string; // ex.: "Parintins", "Sapucaí"
  pilar?: string;
  status: StatusPeca;
  dataSugerida?: string; // ISO yyyy-mm-dd
  horario?: string;
  collab?: string[]; // perfis convidados no collab do Instagram
  legenda: string;
  nota?: string;
  arquivos: Arquivo[];
  historico: EventoHistorico[];
  metricas?: { alcance?: number; salvamentos?: number; envios?: number; curtidas?: number; comentarios?: number; visualizacoes?: number; fonte: string; em?: string } | null;
  // Custo de produção da arte. Só entra o que foi medido; o que falta aparece como "—".
  producao?: Producao;
  // Fotos de origem usadas na arte (nome do arquivo), para o Mural avisar quando uma foto se repete.
  fotosBase?: string[];
  // Crédito e licença de cada foto de terceiros usada na arte (obrigatório para CC BY / CC BY-SA).
  creditos?: { foto: string; autor: string; licenca: string; link: string }[];
  // Publicação pela API oficial do Instagram.
  agendadaPara?: string; // ISO com fuso; o Bastidor publica quando a hora chega
  publicacao?: Publicacao;
}

export interface Publicacao {
  estado: "publicando" | "publicada" | "erro";
  conta?: string; // @ da conta que publicou
  mediaId?: string;
  link?: string;
  em?: string; // ISO
  erro?: string;
  tentativas?: number;
  metricasEm?: string; // última leitura das métricas
}

export interface ContaInstagram {
  igUserId: string;
  username: string;
  tipo?: string; // BUSINESS | MEDIA_CREATOR
  tokenCifrado: string; // token longo, cifrado com a chave do Bastidor
  expiraEm: string; // ISO
  conectadaEm: string;
  conectadaPor: string;
  publicadora?: boolean; // conta que publica as peças do cliente
}

export interface Producao {
  tokens?: number;
  minutos?: number;
  ferramenta?: string;
  registradoEm?: string; // ISO
  fonte?: string; // como foi medido
}

export interface Pauta {
  id: string;
  data?: string;
  rede: Rede;
  titulo: string;
  pilar?: string;
  pecaId?: string;
  origem: string;
  // Pauta aprovada: o agente de conteúdo produz a arte na próxima rodada e manda a peça para aprovação.
  aprovadaEm?: string;
  aprovadaPor?: string;
}

export interface Referencia {
  id: string;
  nome: string;
  tipo: string;
  comunicacao: string;
  licao: string;
  seguidores?: number | null;
  frequencia?: string | null;
  segmento: "camarote" | "rp" | "hospitality" | "incentivo";
}

export interface Achado {
  texto: string;
  fonte: string;
  tema: "comprador" | "instagram" | "linkedin" | "segmento";
}

export interface Pesquisa {
  id: string;
  titulo: string;
  data: string;
  status: "concluida" | "parcial" | "planejada";
  resumo: string;
  link?: string;
}

export interface Campanha {
  id: string;
  objetivo: string;
  rede: string;
  formato: string;
  publico: string;
  metrica: string;
  status: "rascunho" | "pronta" | "no-ar" | "encerrada";
  verba: number | null;
  janela?: string;
}

export interface Workspace {
  id: string;
  slug: string;
  nome: string;
  cliente: string;
  porta_voz: string;
  whatsapp: string;
  site: string;
  regras: string[];
  usuarios: Usuario[];
  perfis: Perfil[];
  levas: { id: string; nome: string; data: string; descricao: string }[];
  pecas: Peca[];
  pautas: Pauta[];
  referencias: Referencia[];
  achados: Achado[];
  pesquisas: Pesquisa[];
  campanhas: Campanha[];
  pendencias: { texto: string; dono: string; feito: boolean }[];
  links: { rotulo: string; url: string }[];
  integracoes?: { instagram?: ContaInstagram[] };
}

export interface Store {
  versao: number;
  workspaces: Workspace[];
}
