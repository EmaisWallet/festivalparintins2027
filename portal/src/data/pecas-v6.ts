import type { Peca } from "@/lib/types";

// Leva "Carnaval diário": peças da rodada diária do agente de conteúdo (pedido do Leonardo, 17/12/2026).
// Só Carnaval, fatos checados em 2+ fontes, fotos que não aparecem em nenhuma outra peça ativa.
// Gerador: project-files/social/modelos-v4/biblioteca.js (peças m6-*). Todo post sai em collab com @alexisdevaulx.

const CTA = "Fale com o Francês: (21) 98125-4099";
const DATAS = "Desfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13.";
const CREDITO_AB = { autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" };

type Def = { id: string; titulo: string; pilar: string; em: string; arquivos: string[]; fotos: string[]; legenda: string; nota: string; fontes: string };

const DEFS: Def[] = [
  {
    id: "m6-sapucai-jurados", titulo: "Sapucaí: nove quesitos, cada um com nota", pilar: "Curiosidade do evento", em: "2026-12-18T12:30:00Z",
    arquivos: ["m6-sapucai-jurados"], fotos: ["r-bateria-laranja.jpg"],
    legenda: `Na Sapucaí, cada escola é julgada em nove quesitos: bateria, samba-enredo, harmonia, evolução, enredo, alegorias e adereços, fantasias, comissão de frente e mestre-sala e porta-bandeira. No Carnaval de 2026, foram 54 jurados, seis para cada quesito.\n\nNo setor 9, com a Global Hospitality, o convidado vê de perto tudo o que está em julgamento.\n\n${DATAS} ${CTA}`,
    nota: "Post único. Foto com o mestre de bateria à frente e os ritmistas atrás (várias pessoas). Números de 2026: as regras de 2027 ainda não saíram.",
    fontes: "Agência Brasil (54 julgadores, seis por quesito, jul/2025); Band Jornalismo (nove quesitos e 54 jurados, fev/2026).",
  },
  {
    id: "m6-sapucai-samba", titulo: "Sapucaí: o samba que conta o enredo", pilar: "Curiosidade do evento", em: "2026-12-18T12:30:00Z",
    arquivos: ["m6-sapucai-samba"], fotos: ["r-ala-musicos.jpg"],
    legenda: `Na Avenida, o samba-enredo conta a história que a escola escolheu para aquele Carnaval. O intérprete puxa do carro de som, a escola inteira canta junto, e o samba é um dos nove quesitos que valem nota.\n\nNo setor 9, com a Global Hospitality, a escola passa cantando a poucos metros.\n\n${DATAS} ${CTA}`,
    nota: "Post único. Foto do intérprete com os músicos (várias pessoas).",
    fontes: "Band Jornalismo (samba-enredo entre os nove quesitos, fev/2026); Billboard Brasil (intérpretes da Sapucaí); Wikipedia, Samba-enredo.",
  },
  {
    id: "m6-sapucai-ordem", titulo: "Sapucaí 2027: quem desfila em cada noite", pilar: "Curiosidade do evento", em: "2026-12-21T12:00:00Z",
    arquivos: ["m6-sapucai-ordem"], fotos: ["r-bateria.jpg"],
    legenda: `O sorteio da Liesa já definiu a ordem do Carnaval de 2027 na Sapucaí. São doze escolas do Grupo Especial, quatro por noite.\n\nDomingo, 7 de fevereiro\n• União de Maricá\n• Beija-Flor\n• Paraíso do Tuiuti\n• Vila Isabel\n\nSegunda-feira, 8 de fevereiro\n• Mocidade\n• Unidos da Tijuca\n• Salgueiro\n• Imperatriz Leopoldinense\n\nTerça-feira, 9 de fevereiro\n• Portela\n• Viradouro\n• Grande Rio\n• Mangueira\n\nNo sábado, 13 de fevereiro, as seis melhores colocadas voltam à Avenida no Desfile das Campeãs.\n\nO Francês leva sua empresa ao setor 9 na noite escolhida, e a Global Hospitality recebe seus convidados com a escola do coração a poucos metros.\n\n${CTA}`,
    nota: "Post único. Foto com o intérprete e a escola atrás (várias pessoas); o recorte deixa de fora a faixa da escola e o ano da foto (2015). Ordem do sorteio da Liesa de abril de 2026.",
    fontes: "Diário do Rio (ordem dos desfiles 2027, quatro escolas por noite); IstoÉ Dinheiro (17/04/2026); Itatiaia (sorteio da Liesa); Correio da Manhã (03/12/2026: Campeãs em 13/02 com as seis melhores).",
  },
  {
    id: "m6-sapucai-campeas", titulo: "Sapucaí 2027: a noite das Campeãs", pilar: "Evento + hospitalidade", em: "2026-12-23T12:00:00Z",
    arquivos: ["m6-sapucai-campeas"], fotos: ["alexis/alexis-parceiros-global.jpg"],
    legenda: `Depois das três noites de disputa e da apuração, a Sapucaí ainda guarda uma noite. No sábado, 13 de fevereiro, as seis escolas mais bem colocadas do Grupo Especial voltam à Avenida no Desfile das Campeãs.\n\nÉ a noite de rever os grandes desfiles do ano, já sem a tensão das notas. A Viradouro, campeã de 2026, defende o título na terça-feira, 9 de fevereiro.\n\nO Francês leva sua empresa ao setor 9, e a Global Hospitality recebe seus convidados também na noite das Campeãs.\n\n${DATAS} ${CTA}`,
    nota: "Post único, família B. Capa com o Alexis e três convidados no camarote, de camisa \"Celebrar é Global\" (foto do Alexis, reserva de 22/12; só nitidez e ruído, rostos intactos). A Global vende as Campeãs.",
    fontes: "Correio da Manhã (03/12/2026: Campeãs em 13/02 com as seis melhores); Folha de Pernambuco e Agência Brasil (formato das Campeãs, fev/2026); InfoMoney, Band e Correio da Manhã (Viradouro campeã de 2026, 4º título); Diário do Rio e IstoÉ Dinheiro (Viradouro na terça, 9/02).",
  },
  {
    id: "m6-sapucai-ensaios", titulo: "Sapucaí 2027: os ensaios técnicos de janeiro", pilar: "Curiosidade do evento", em: "2026-12-24T12:00:00Z",
    arquivos: ["m6-sapucai-ensaios"], fotos: ["alexis/alexis-letreiro-convidada.jpg"],
    legenda: `Antes do Carnaval, a Sapucaí se aquece. Nos ensaios técnicos, as doze escolas do Grupo Especial ensaiam na própria pista do desfile, três por noite, com entrada gratuita.\n\nEnsaios técnicos de 2027\n• Sábado, 23 de janeiro: União de Maricá, Beija-Flor e Paraíso do Tuiuti\n• Domingo, 24 de janeiro: Vila Isabel, Mocidade e Unidos da Tijuca\n• Sábado, 30 de janeiro: Salgueiro, Imperatriz e Portela\n• Domingo, 31 de janeiro: Viradouro, Grande Rio e Mangueira\n\nEm fevereiro, é a vez dos desfiles. O Francês leva sua empresa ao setor 9, e a Global Hospitality recebe seus convidados a poucos metros da Avenida.\n\n${DATAS} ${CTA}`,
    nota: "Post único, família A. Capa com o Alexis e uma convidada diante do letreiro da Global, com outros convidados ao fundo (foto do Alexis, reserva de 22/12; só nitidez e ruído, rostos intactos).",
    fontes: "Diário do Rio (10/09/2026, calendário da Liesa por escola); Correio 24 Horas (mesmas datas, gratuitos; lista o Salgueiro também no dia 24, provável erro); Prensa Mercosur (23, 24, 30 e 31/01, entrada gratuita na pista).",
  },
  {
    id: "m6-sapucai-lavagem", titulo: "Sapucaí 2027: a lavagem que abre os caminhos", pilar: "Curiosidade do evento", em: "2026-12-30T12:00:00Z",
    arquivos: ["m6-sapucai-lavagem"], fotos: ["alexis/alexis-passista.jpg"],
    legenda: `Antes do Carnaval, a Sapucaí é abençoada. Na Lavagem da Sapucaí, as baianas das escolas de samba, ao lado de baterias, casais de mestre-sala e porta-bandeira e da velha guarda, perfumam a pista com ervas e água de cheiro para abrir os caminhos dos desfiles.\n\nO ritual acontece todos os anos desde 2011, no último dia de ensaios técnicos. Em 2027, a lavagem será no domingo, 31 de janeiro, às 17h, antes dos ensaios de Viradouro, Grande Rio e Mangueira.\n\nUma semana depois, começam os desfiles. O Francês leva sua empresa ao setor 9, e a Global Hospitality recebe seus convidados a poucos metros da Avenida.\n\n${DATAS} ${CTA}`,
    nota: "Post único, família B. Capa com o Alexis e uma passista no camarote (foto do Alexis, reserva de 22/12; só nitidez e ruído, rostos intactos).",
    fontes: "Agência Brasil (fev/2024: baianas, velha guarda, mestres-salas e porta-bandeiras; ervas, água de cheiro e defumadores; anual desde 2011); Diário do Rio (ervas, água de cheiro e água benta, no último dia de ensaios); Billboard Brasil (15 anos em 2025, baianas com bateria e casais); Diário do Rio e Correio 24 Horas (lavagem em 31/01/2027 às 17h).",
  },
];

export const PECAS_V6: Peca[] = DEFS.map((d) => ({
  id: d.id,
  titulo: d.titulo,
  rede: "instagram",
  formato: d.arquivos.length > 1 ? "carrossel" : "imagem",
  formatoDetalhe: d.arquivos.length > 1 ? `Carrossel · ${d.arquivos.length} lâminas` : "Post único",
  evento: "Sapucaí",
  pilar: d.pilar,
  leva: "v6",
  status: "em-aprovacao",
  horario: "19:00",
  collab: ["@alexisdevaulx"],
  legenda: d.legenda,
  nota: `${d.nota} Fonte: ${d.fontes}`,
  arquivos: d.arquivos.map((a, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v6/${a}.jpg`, rotulo: d.arquivos.length > 1 ? `Lâmina ${i + 1}` : "Post" })),
  historico: [{ em: d.em, por: "Agente de conteúdo", acao: "Criada", nota: "Rodada diária: Carnaval, fatos em 2+ fontes, foto que não se repete." }],
  metricas: null,
  fotosBase: d.fotos,
  creditos: d.fotos.filter((f) => !f.startsWith("alexis/")).map((f) => ({ foto: f.replace(/\.jpg$/, ""), ...CREDITO_AB })), // fotos do Alexis: acervo dele, sem crédito externo
}));
