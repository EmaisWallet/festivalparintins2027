import type { Peca, Pauta } from "@/lib/types";

// Leva "Biblioteca renovada" (14/12/2026), pedida pelo Leonardo: fotos novas em alta definição,
// nenhuma foto repetida entre as peças, e as levas anteriores vão para o arquivo.
// Formato aprovado (modelos-v2/v3): curiosidade do evento → frase do Francês ou hospitalidade → contato.
// Gerador: project-files/social/modelos-v4/biblioteca.js. Todo post sai em collab com @alexisdevaulx.
// Fotos de terceiros: Wikimedia Commons, com autor e licença em `creditos` (ver também modelos-v4/creditos.md).

const CTA = "Fale com o Francês: (21) 98125-4099";
const cta = CTA.charAt(0).toLowerCase() + CTA.slice(1);
const FRASE = "Frase em primeira pessoa: o Alexis revisa antes de publicar.";

type Credito = { foto: string; autor: string; licenca: string; link: string };
const C = (foto: string, autor: string, licenca: string, arquivo: string): Credito =>
  ({ foto, autor, licenca, link: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo.replace(/ /g, "_"))}` });

// Fotos do Commons usadas nesta leva (cada uma em uma peça só).
const CR: Record<string, Credito> = {
  "sap-apoteose": C("sap-apoteose", "Fernando Frazão/Agência Brasil", "CC BY 3.0 BR", "Desfile Imperatriz Leopoldinense 2014 (906176).jpg"),
  "sap-ala-azul": C("sap-ala-azul", "Viniciusmarvin", "CC BY-SA 4.0", "Desfile da Unidos de Vila Isabel no Carnaval de 2025, Rio de Janeiro, Brasil 56.jpg"),
  "sap-carruagem": C("sap-carruagem", "Tomaz Silva/Agência Brasil", "CC BY 3.0 BR", "Desfile Grande Rio 2016 (dsc5576).jpg"),
  "sap-ala-branca": C("sap-ala-branca", "Viniciusmarvin", "CC BY-SA 4.0", "Desfile da Imperatriz Leopoldinense no Carnaval de 2025, Rio de Janeiro, Brasil 38.jpg"),
  "sap-ala-dourada": C("sap-ala-dourada", "Viniciusmarvin", "CC BY-SA 4.0", "Desfile da Unidos da Tijuca no Carnaval de 2025, Rio de Janeiro, Brasil 34.jpg"),
  "sap-bateria": C("sap-bateria", "Tomaz Silva/Agência Brasil", "CC BY 3.0 BR", "Desfile Beija Flor 2016 (dsc5211).jpg"),
  "sap-arquibancada": C("sap-arquibancada", "Tomaz Silva/Agência Brasil", "CC BY 3.0 BR", "Desfile Grande Rio 2016 (dsc5926).jpg"),
  "sap-carro-laranja": C("sap-carro-laranja", "Tomaz Silva/Agência Brasil", "CC BY 3.0 BR", "Desfile Beija Flor 2016 (dsc5317).jpg"),
  "par-galera-azul": C("par-galera-azul", "Wilson Dantas de Brito Neto", "CC BY-SA 4.0", "Marujada de Guerra do Boi Caprichoso.jpg"),
  "par-galera-vermelha": C("par-galera-vermelha", "Ministério da Cultura (Caravana da Cultura)", "CC BY 2.0", "Caravana da Cultura - Parintins (19502075121).jpg"),
  "par-rio-aereo": C("par-rio-aereo", "Ministério da Cultura", "CC BY 2.0", "Festival de Parintins (43468099932).jpg"),
  "par-fogos": C("par-fogos", "Leandrosnascimento", "CC BY-SA 4.0", "TORCIDA DO BOI CAPRICHOSO NO FESTIVAL DE PARINTINS NO AMAZONAS, BRASIL.jpg"),
  "par-arena": C("par-arena", "Bianca Paiva/Agência Brasil", "CC BY 3.0 BR", "Boi Garantido 2016.jpg"),
  "par-marujada": C("par-marujada", "Ministério da Cultura (Caravana da Cultura)", "CC BY 2.0", "Caravana da Cultura - Parintins (19471799156).jpg"),
  "mon-iates-torcida": C("mon-iates-torcida", "35mmMan", "CC BY 2.0", "Yachts and spectators in the harbour (27912204156).jpg"),
  "mon-circuito-aereo": C("mon-circuito-aereo", "crash71100", "CC0", "Monaco (54799635641).jpg"),
  "mon-varandas": C("mon-varandas", "Gabriel Hutchinson Photography", "CC BY-SA 4.0", "Monaco F1.jpg"),
  "mon-cassino-noite": C("mon-cassino-noite", "Renek78", "CC BY-SA 4.0", "Casino Square, Monaco in July 2020 02.jpg"),
  "mon-porto-aereo": C("mon-porto-aereo", "Dennis G. Jarvis", "CC BY-SA 2.0", "Monaco-002595 - La Condamine (16032207321).jpg"),
  "int-aereo": C("int-aereo", "Governo do Estado de São Paulo", "CC BY 2.0", "Grande Prêmio São Paulo de Fórmula 1 (52497080967).jpg"),
  "int-reta": C("int-reta", "Boaventuravinicius", "CC BY-SA 4.0", "Autódromo de Interlagos em Dezembro de 2023.jpg"),
};

type Def = {
  id: string; titulo: string; evento: string; pilar: string; data: string; horario: string;
  arquivos: string[]; fotos: string[]; legenda: string; nota: string; fontes?: string;
};

// Peças cujas fotos ainda não puderam ser baixadas (o Wikimedia bloqueou o servidor por excesso de pedidos).
// Ficam no calendário como pauta e entram na biblioteca assim que a arte for gerada.
const AGUARDANDO_FOTO: string[] = [];

const DEFS: Def[] = [
  {
    id: "c4-sapucai-niemeyer", titulo: "Sapucaí: a Avenida de Niemeyer", evento: "Sapucaí", pilar: "Evento + hospitalidade",
    data: "2026-12-15", horario: "19:00",
    arquivos: ["c4-sapucai-niemeyer-01", "c4-sapucai-niemeyer-02", "c4-sapucai-niemeyer-03", "c4-sapucai-niemeyer-04"],
    fotos: ["sap-apoteose", "sap-ala-azul", "global/lounge-dourado.jpg", "sap-carruagem"],
    legenda: `O Sambódromo do Rio foi desenhado por Oscar Niemeyer e inaugurado em 1984. O arco no fim da Avenida, na Praça da Apoteose, é dele também.\n\nVista de cima, cada ala vira um bloco de fantasias iguais. Vista do setor 9, com a Global Hospitality, a escola passa a poucos metros, e o resto da noite já está resolvido.\n\nDesfiles de 2027: 7, 8, 9 e 13 de fevereiro. ${CTA}`,
    nota: `Abre com o arco da Apoteose, lâmina 3 é o bilhete do Alexis, fecha com o contato. ${FRASE}`,
    fontes: "Prefeitura do Rio / Riotur (Sambódromo de Oscar Niemeyer, 1984).",
  },
  {
    id: "c4-parintins-cores", titulo: "Parintins: azul de um lado, vermelho do outro", evento: "Parintins", pilar: "Evento + hospitalidade",
    data: "2026-12-17", horario: "19:00",
    arquivos: ["c4-parintins-cores-01", "c4-parintins-cores-02", "c4-parintins-cores-03", "c4-parintins-cores-04"],
    fotos: ["par-fogos", "par-galera-vermelha", "kwati/kwati-11.jpg", "par-rio-aereo"],
    legenda: `Em Parintins, a torcida também é julgada. A galera é um dos 21 itens que valem nota: o Caprichoso de azul, o Garantido de vermelho, cada um no seu lado da arena.\n\nDepois da noite no Bumbódromo, o convidado volta para a Kwati, na beira do rio.\n\nFestival de 2027: 25 a 27 de junho, com camarote e hospedagem num pacote só. ${CTA}`,
    nota: `Só pacote completo (camarote + Kwati), nada avulso. ${FRASE}`,
    fontes: "CNN Brasil, \"Festival de Parintins 2025: conheça os 21 itens de Caprichoso e Garantido\".",
  },
  {
    id: "m4-monaco-iates", titulo: "Mônaco: o porto vira camarote", evento: "Mônaco", pilar: "Curiosidade do evento",
    data: "2026-12-19", horario: "11:00", arquivos: ["m4-monaco-iates"], fotos: ["mon-iates-torcida"],
    legenda: `No fim de semana do Grande Prêmio, o Port Hercule lota de iates, e quem está a bordo assiste à corrida do convés: a pista contorna o porto.\n\nGrande Prêmio de Mônaco 2027: 4 a 6 de junho. ${CTA}`,
    nota: "Post único, foto com público (várias pessoas nos iates).",
    fontes: "Formula1.com (traçado do circuito em volta do Port Hercule).",
  },
  {
    id: "m4-sapucai-alas", titulo: "Sapucaí: cada ala, uma cor", evento: "Sapucaí", pilar: "Curiosidade do evento",
    data: "2026-12-22", horario: "19:00", arquivos: ["m4-sapucai-alas"], fotos: ["sap-ala-branca"],
    legenda: `Na Avenida, cada ala desfila com a mesma fantasia, do primeiro ao último componente. É por isso que, vista do alto, a escola parece pintada em faixas.\n\nPara ver de perto, no setor 9 da Global Hospitality, nos dias 7, 8, 9 e 13 de fevereiro de 2027: ${cta}`,
    nota: "Moldura, foto aérea com dezenas de pessoas.",
  },
  {
    id: "c4-monaco", titulo: "Mônaco: a cidade inteira vira arquibancada", evento: "Mônaco", pilar: "Evento + hospitalidade",
    data: "2026-12-26", horario: "11:00",
    arquivos: ["c4-monaco-01", "c4-monaco-02", "c4-monaco-03", "c4-monaco-04"],
    fotos: ["mon-circuito-aereo", "mon-varandas", "monaco/mesa-terraco.jpg", "mon-cassino-noite"],
    legenda: `O circuito de Mônaco passa pelas ruas da cidade. Nos dias de corrida, as varandas dos prédios em volta da pista ficam cheias de gente assistindo.\n\nEm 2025, os convidados do Francês tiveram mesa posta no terraço, com a corrida passando embaixo.\n\nGrande Prêmio de Mônaco 2027: 4 a 6 de junho. ${CTA}`,
    nota: `O local de 2027 ainda não está confirmado: a legenda fala de 2025. ${FRASE}`,
    fontes: "Formula1.com (circuito de rua de Monte Carlo).",
  },
  {
    id: "m4-parintins-fogos", titulo: "Parintins: três noites de arena", evento: "Parintins", pilar: "Curiosidade do evento",
    data: "2026-12-29", horario: "19:00", arquivos: ["m4-parintins-fogos"], fotos: ["par-galera-azul"],
    legenda: `O Festival de Parintins dura três noites. Em cada uma, os dois bois se apresentam e a arena acende de novo.\n\nEm 2027, são 25, 26 e 27 de junho, com camarote e hospedagem na Kwati num pacote só. ${CTA}`,
    nota: "Foto da arena à noite com o Caprichoso em grupo. Só pacote completo.",
  },
  {
    id: "c4-calendario-2027", titulo: "O ano de 2027 do Francês", evento: "Calendário 2027", pilar: "Portfólio",
    data: "2027-01-02", horario: "11:00",
    arquivos: ["c4-calendario-2027-01", "c4-calendario-2027-02", "c4-calendario-2027-03", "c4-calendario-2027-04"],
    fotos: ["sap-ala-dourada", "mon-porto-aereo", "par-arena", "int-reta"],
    legenda: `O ano de 2027 do Francês:\n\nFevereiro: Carnaval na Sapucaí, com a Global Hospitality (7, 8 e 9).\nJunho: Grande Prêmio de Mônaco (4 a 6).\nJunho: Festival de Parintins, no camarote do Francês (25 a 27).\nNovembro: GP de São Paulo, em Interlagos (5 a 7).\n\nPara garantir lugar em qualquer um deles, ${cta}`,
    nota: "Primeiro post do ano. Agora com foto de Interlagos em alta na última lâmina.",
  },
  {
    id: "m4-sapucai-bateria", titulo: "Sapucaí: a bateria passa perto", evento: "Sapucaí", pilar: "Evento + hospitalidade",
    data: "2027-01-05", horario: "19:00", arquivos: ["m4-sapucai-bateria"], fotos: ["sap-bateria"],
    legenda: `Quando a bateria chega, a arquibancada inteira sente no peito. Da frisa do setor 9, ela passa a poucos metros.\n\nDesfiles de 2027: 7, 8, 9 e 13 de fevereiro. ${CTA}`,
    nota: "Foto com ritmistas em grupo (regra de 3+ pessoas).",
  },
  {
    id: "m4-interlagos", titulo: "Interlagos: a corrida ao contrário", evento: "GP São Paulo", pilar: "Curiosidade do evento",
    data: "2027-01-07", horario: "19:00", arquivos: ["m4-interlagos"], fotos: ["int-aereo"],
    legenda: `Interlagos é um dos poucos circuitos da Fórmula 1 em que os carros correm no sentido anti-horário.\n\nGP de São Paulo 2027: 5 a 7 de novembro. ${CTA}`,
    nota: "Primeiro post do GP de São Paulo. Foto aérea do circuito em dia de corrida.",
    fontes: "Prefeitura de São Paulo, página do Autódromo de Interlagos (sentido anti-horário).",
  },
  {
    id: "c4-sapucai-noite", titulo: "Sapucaí: uma noite no setor 9", evento: "Sapucaí", pilar: "Hospitalidade",
    data: "2027-01-09", horario: "11:00",
    arquivos: ["c4-sapucai-noite-01", "c4-sapucai-noite-02", "c4-sapucai-noite-03", "c4-sapucai-noite-04"],
    fotos: ["sap-ala-dourada", "global/torre-frios.jpg", "global/frisa.jpg", "sap-carro-laranja"],
    legenda: `A noite de desfile vai madrugada adentro e termina com café da manhã. No setor 9, com a Global Hospitality, o convidado tem buffet do início ao fim, frisa de frente para a Avenida e lounge para descansar entre uma escola e outra.\n\nDesfiles de 2027: 7, 8, 9 e 13 de fevereiro. ${CTA}`,
    nota: `Carrossel de hospitalidade: arquibancada, detalhe do buffet, bilhete na frisa, carro alegórico no fecho. ${FRASE}`,
  },
  {
    id: "m4-parintins-marujada", titulo: "Parintins: o ritmo de cada boi", evento: "Parintins", pilar: "Curiosidade do evento",
    data: "2027-01-12", horario: "19:00", arquivos: ["m4-parintins-marujada"], fotos: ["par-marujada"],
    legenda: `Em Parintins, cada boi tem a sua percussão. A do Caprichoso se chama Marujada de Guerra. A do Garantido, Batucada. As duas também valem nota.\n\nFestival de 2027: 25 a 27 de junho, com camarote e hospedagem num pacote só. ${CTA}`,
    nota: "Foto da percussão em grupo.",
    fontes: "Portal Amazônia, \"Batucada ou Marujada (Festival Folclórico de Parintins)\".",
  },
  {
    id: "m4-feijoada", titulo: "A Feijoada do Francês volta em 2028", evento: "Feijoada", pilar: "Hospitalidade",
    data: "2027-01-14", horario: "12:00", arquivos: ["m4-feijoada"], fotos: ["feijoada/prato.jpg"],
    legenda: `A Feijoada do Francês tira 2027 de folga e volta em 18 de fevereiro de 2028. Mesa farta, samba e os amigos de sempre.\n\nPara ficar na lista da próxima, ${cta}`,
    nota: `Foto da própria Feijoada do Francês (acervo dele). ${FRASE}`,
  },
];

export const PECAS_V4: Peca[] = DEFS.filter((d) => !AGUARDANDO_FOTO.includes(d.id)).map((d) => ({
  id: d.id,
  titulo: d.titulo,
  rede: "instagram",
  formato: d.arquivos.length > 1 ? "carrossel" : "imagem",
  formatoDetalhe: d.arquivos.length > 1 ? `Carrossel · ${d.arquivos.length} lâminas` : "Post único",
  evento: d.evento,
  pilar: d.pilar,
  leva: "v4",
  status: "em-aprovacao",
  dataSugerida: d.data,
  horario: d.horario,
  collab: ["@alexisdevaulx"],
  legenda: d.legenda,
  nota: d.fontes ? `${d.nota} Fonte: ${d.fontes}` : d.nota,
  arquivos: d.arquivos.map((a, i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v4/${a}.jpg`, rotulo: d.arquivos.length > 1 ? `Lâmina ${i + 1}` : "Post" })),
  historico: [{ em: "2026-12-14T23:00:00Z", por: "Agente de conteúdo", acao: "Criada", nota: "Biblioteca renovada: fotos novas em alta, nenhuma repetida entre as peças." }],
  metricas: null,
  fotosBase: d.fotos,
  creditos: d.fotos.filter((f) => CR[f]).map((f) => CR[f]),
}));

const origem = "Biblioteca renovada (14/12/2026)";
export const PAUTAS_V4: Pauta[] = DEFS.map((d, i) => {
  const pronta = !AGUARDANDO_FOTO.includes(d.id);
  return { id: `pv4-${i + 1}`, data: d.data, rede: "instagram" as const, titulo: pronta ? d.titulo : `${d.titulo} (aguarda foto)`, pilar: d.pilar, pecaId: pronta ? d.id : undefined, origem };
});

// Pautas da leva anterior (calendário dez–jan) e dos documentos antigos do LinkedIn, substituídas por esta leva.
export const PAUTAS_SUBSTITUIDAS_V4 = ["pv3-1", "pv3-2", "pv3-3", "pv3-4", "pv3-5", "pv3-6", "pv3-7", "pv3-8", "pv3-9", "pv3-gp-sp", "pa3", "pa13"];

// Levas superadas: as peças vão para o arquivo (status "arquivada"), não são apagadas.
export const LEVAS_ARQUIVADAS = ["v1", "v2", "v3"];
export const ARQUIVAMENTO = {
  em: "2026-12-14T23:00:00Z",
  nota: "Arquivada na renovação da biblioteca (14/12/2026): layout antigo ou fotos repetidas. Substituída pela leva \"Biblioteca renovada\".",
};

// Checagem de fatos de 15/12/2026 (thread "Revisar posts de Carnaval"): legendas e lâminas corrigidas
// (datas com as Campeãs, "fantasias iguais", "madrugada adentro", foto da lâmina 1 da noite no setor 9).
// O banco recebe a legenda, as fotos e os créditos novos uma vez, se a peça ainda não foi ao ar.
export const CORRIGIDAS_CHECAGEM = ["c4-sapucai-niemeyer", "m4-sapucai-alas", "m4-sapucai-bateria", "c4-sapucai-noite"];
