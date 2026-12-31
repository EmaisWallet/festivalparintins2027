import type { Peca } from "@/lib/types";

// Revisão das peças (pedido do Leonardo, 17/12/2026): nenhuma foto repetida entre peças ativas.
// Cada troca é aplicada uma vez só (marca "Fotos trocadas" no histórico) e não muda o status da peça:
// a legenda que o Alexis aprovou continua igual; só as lâminas repetidas mudam.
// Gerador das lâminas: project-files/social/modelos-v4/biblioteca.js.
const W = (arquivo: string) => `https://commons.wikimedia.org/wiki/File:${arquivo}`;
export type Troca = { id: string; em: string; nota: string; voltaParaAprovacao?: boolean } & Pick<Peca, "arquivos" | "fotosBase" | "creditos"> & Partial<Pick<Peca, "formato" | "formatoDetalhe">>;

export const TROCAS_DE_FOTO: Troca[] = [
  {
    id: "c3-sapucai",
    em: "2026-12-17T15:00:00Z",
    nota: "As lâminas 1, 3 e 4 eram as mesmas fotos de \"Sapucaí: a Avenida de Niemeyer\". Trocadas por fotos que não aparecem em nenhuma outra peça (ala e bateria na Avenida, champagne no setor 9). Legenda igual.",
    arquivos: [1, 2, 3, 4].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v3/c3-sapucai-0${i}.jpg?v=20261217`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["r-bateria-amarela.jpg", "sap-arquibancada.jpg", "global/champagne-balde.jpg", "r-avenida.jpg"],
    creditos: [
      { foto: "r-bateria-amarela", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
      { foto: "sap-arquibancada", autor: "Tomaz Silva/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Grande_Rio_2016_%28dsc5926%29.jpg") },
      { foto: "r-avenida", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
    ],
  },
  {
    id: "c5-antes-da-avenida",
    em: "2026-12-18T15:00:00Z",
    nota: "Refeita a pedido do Alexis: credenciamento no hotel, customização da camisa, meeting point e desembarque em frente ao camarote. Fotos do acervo da Global. Faltam fotos do hotel (Hilton Copacabana), das vans da Brummie Lines e do embarque dos clientes: pedidas ao Alexis.",
    arquivos: [1, 2, 3, 4, 5].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v5/c5-antes-da-avenida-0${i}.jpg?v=20261218`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["global/camiseta.jpg", "global/customizacao-1.jpg", "global/customizacao-2.jpg", "global/onibus.jpg", "global/celebrar.jpg", "global/fachada.jpg"],
    creditos: [],
  },
  {
    id: "c5-antes-da-avenida",
    em: "2026-12-18T15:30:00Z",
    nota: "Pedido do Leonardo: capa com o hotel à noite (Hilton Copacabana, foto livre do Commons, recortada sem os letreiros da época em que o prédio era Windsor Atlântica) e a lâmina \"Celebrar é Global\" com a foto inteira, sem cortar a frase. Agora são 6 lâminas. Legenda igual.",
    arquivos: [1, 2, 3, 4, 5, 6].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v5/c5-antes-da-avenida-0${i}.jpg?v=20261218b`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["hilton-noite.jpg", "global/camiseta.jpg", "global/customizacao-1.jpg", "global/customizacao-2.jpg", "global/onibus.jpg", "global/celebrar.jpg", "global/fachada.jpg"],
    creditos: [
      { foto: "hilton-noite", autor: "Marinelson Almeida", licenca: "CC BY 2.0", link: W("Hotel_Windsor_de_frente_para_o_Altar._(9377133809).jpg") },
    ],
  },
  {
    id: "c5-antes-da-avenida",
    em: "2026-12-18T16:00:00Z",
    nota: "Capa trocada pela foto que o Leonardo mandou: fachada do Hilton Copacabana ao entardecer, com o letreiro do hotel. Resto do carrossel e legenda iguais.",
    arquivos: [1, 2, 3, 4, 5, 6].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v5/c5-antes-da-avenida-0${i}.jpg?v=20261218c`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["hilton-fachada.jpg", "global/camiseta.jpg", "global/customizacao-1.jpg", "global/customizacao-2.jpg", "global/onibus.jpg", "global/celebrar.jpg", "global/fachada.jpg"],
    creditos: [],
  },
  {
    id: "c5-antes-da-avenida",
    em: "2026-12-19T12:00:00Z",
    nota: "Pedido do Alexis (18/12): não gostou da última foto. O fecho agora é a taça do camarote Global Hospitality. Resto igual. Voltou para a aprovação dele.",
    arquivos: [1, 2, 3, 4, 5, 6].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v5/c5-antes-da-avenida-0${i}.jpg?v=20261219`, rotulo: `Lâmina ${i}` })),
    fotosBase: ["hilton-fachada.jpg", "global/camiseta.jpg", "global/customizacao-1.jpg", "global/customizacao-2.jpg", "global/onibus.jpg", "global/celebrar.jpg", "global/taca.jpg"],
    creditos: [],
    voltaParaAprovacao: true,
  },
  // 22/12/2026: capa com o Alexis no camarote (fotos que o Leonardo mandou; melhoria só de nitidez, ruído e contraste, rostos intactos).
  // Análise do perfil dele: posts com o Alexis e outras pessoas rendem cerca de 3 vezes mais. Voltam para a aprovação dele.
  {
    id: "c3-sapucai",
    em: "2026-12-22T12:30:00Z",
    nota: "Capa nova com o Alexis e passistas no camarote Global Hospitality. As 4 lâminas de antes seguem depois da capa. Legenda igual. Voltou para a aprovação do Alexis.",
    voltaParaAprovacao: true,
    arquivos: [1, 2, 3, 4, 5].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v3/c3-sapucai-0${i}.jpg?v=20261222`, rotulo: `Lâmina ${i}` })),
    formatoDetalhe: "Carrossel · 5 lâminas",
    fotosBase: ["alexis/alexis-passistas.jpg", "r-bateria-amarela.jpg", "sap-arquibancada.jpg", "global/champagne-balde.jpg", "r-avenida.jpg"],
    creditos: [
      { foto: "r-bateria-amarela", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
      { foto: "sap-arquibancada", autor: "Tomaz Silva/Agência Brasil", licenca: "CC BY 3.0 BR", link: W("Desfile_Grande_Rio_2016_%28dsc5926%29.jpg") },
      { foto: "r-avenida", autor: "Agência Brasil (autor a confirmar)", licenca: "CC BY 3.0 BR", link: "https://commons.wikimedia.org/wiki/Category:Photographs_by_Ag%C3%AAncia_Brasil" },
    ],
  },
  {
    id: "c4-sapucai-niemeyer",
    em: "2026-12-22T12:30:00Z",
    nota: "Capa nova com o Alexis e convidados na escadaria do camarote Global Hospitality. As 4 lâminas de antes seguem depois da capa. Legenda igual. Voltou para a aprovação do Alexis.",
    voltaParaAprovacao: true,
    arquivos: [1, 2, 3, 4, 5].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v4/c4-sapucai-niemeyer-0${i}.jpg?v=20261222`, rotulo: `Lâmina ${i}` })),
    formatoDetalhe: "Carrossel · 5 lâminas",
    fotosBase: ["alexis/alexis-escadaria-global.jpg", "sap-apoteose", "sap-ala-azul", "global/lounge-dourado.jpg", "sap-carruagem"],
    creditos: [],
  },
  {
    id: "m4-sapucai-alas",
    em: "2026-12-22T12:30:00Z",
    nota: "Virou carrossel de 2 lâminas: capa com o Alexis e convidadas no camarote Global Hospitality, depois a foto das alas. Legenda igual. Voltou para a aprovação do Alexis.",
    voltaParaAprovacao: true,
    arquivos: [1, 2].map((i) => ({ tipo: "imagem" as const, src: `/midia/pecas/v4/m4-sapucai-alas-0${i}.jpg?v=20261222`, rotulo: `Lâmina ${i}` })),
    formato: "carrossel",
    formatoDetalhe: "Carrossel · 2 lâminas",
    fotosBase: ["alexis/alexis-convidadas-global.jpg", "sap-ala-branca"],
    creditos: [],
  },
  // 31/12/2026: pedidos do Alexis no painel de ajustes (30/12).
  {
    id: "m6-sapucai-ensaios",
    em: "2026-12-31T12:00:00Z",
    nota: "O Alexis pediu para trocar a foto. Nova capa: passistas e um passista no camarote, foto que não aparece em nenhuma outra peça. Legenda igual.",
    arquivos: [{ tipo: "imagem" as const, src: "/midia/pecas/v6/m6-sapucai-ensaios.jpg?v=20261231", rotulo: "Post" }],
    fotosBase: ["alexis/passistas-sem-alexis.jpg"],
    creditos: [],
    voltaParaAprovacao: true,
  },
  {
    id: "m6-sapucai-campeas",
    em: "2026-12-31T12:00:00Z",
    nota: "Frase da lâmina trocada pela primeira linha do texto do Alexis, só com revisão de português. Foto igual.",
    arquivos: [{ tipo: "imagem" as const, src: "/midia/pecas/v6/m6-sapucai-campeas.jpg?v=20261231", rotulo: "Post" }],
    fotosBase: ["alexis/alexis-parceiros-global.jpg"],
    creditos: [],
    voltaParaAprovacao: true,
  },
];

// Padrão do feed (Leonardo, 18/12/2026): cada post usa uma família só, do começo ao fim.
// A = foto inteira; B = faixa branca embaixo. Os posts se alternam no feed. Mudança de layout,
// sem mexer no texto nem no status: não volta para a aprovação do Alexis (decisão do Leonardo).
// 22/12/2026 (Leonardo): texto centralizado na faixa branca da família B (o respiro de baixo sobrava).
// Lâminas da família B refeitas; a versão nova também renova o cache das demais.
export const LAYOUT_PADRAO = {
  em: "2026-12-22T20:30:00Z",
  versao: "20261222b",
  familia: {
    "c3-sapucai": "B", "c4-sapucai-niemeyer": "A", "m4-sapucai-alas": "B", "m4-sapucai-bateria": "A", "c4-sapucai-noite": "B",
    "c5-antes-da-avenida": "B", "c5-bar-setor-9": "A", "m5-cozinha-de-chef": "B", "m5-metro-quadrado": "A", "c5-sua-marca": "B",
    "m6-sapucai-jurados": "A", "m6-sapucai-samba": "B", "m6-sapucai-ordem": "A", "m6-sapucai-campeas": "B", "m6-sapucai-ensaios": "A", "m6-sapucai-lavagem": "B",
  } as Record<string, "A" | "B">,
};
export const FAMILIA_ROTULO = { A: "Foto inteira", B: "Faixa branca embaixo" } as const;

// Legendas escritas pelo Alexis no painel de ajustes (18/12/2026): entram como ele escreveu,
// só com revisão de português e formatação de legenda de Instagram, mais a linha padrão de datas e contato.
// Voltam para a aprovação dele. ref = data exata do "Ajuste pedido".
export type LegendaDoAlexis = { id: string; ref: string; em: string; legenda: string };
export const LEGENDAS_DO_ALEXIS: LegendaDoAlexis[] = [
  { id: "m5-metro-quadrado", ref: "2026-12-18T13:36:59.798Z", em: "2026-12-18T15:00:00Z", legenda: "Sapucaí: o luxo do distanciamento social\n\nEssa frase resume com precisão a grande virada de chave da hospitalidade de ultra-alto padrão que você encontra no camarote corporativo Global Hospitality, no setor 9.\n\nO conceito de luxo em eventos deixou de ser sobre ostentar excessos e passou a ser sobre espaço, conforto e exclusividade. É pensando nisso que oferecemos:\n\n• Densidade reduzida (mais m² por pessoa): em vez de vender ou convidar até a capacidade máxima do espaço, limita-se o número de presentes. Não ter que esbarrar em ninguém ou disputar lugar é a marca registrada do nosso camarote!\n\n• Circulação fluida e ausência de filas: aqui, nada de fricção. Você chega ao bar premium, ao buffet de alta gastronomia ou aos banheiros sem esperar e sem aglomeração. São cuidados e respeito ao tempo do convidado.\n\n• Privacidade e conforto acústico: aqui oferecemos um ambiente com a possibilidade de manter uma conversa normal sem precisar gritar, além de ter lounges reservados e assentos confortáveis disponíveis para quem quiser sentar.\n\n• Segurança e tranquilidade: você encontra aqui um ambiente altamente selecionado, com controle rigoroso de acesso, onde as pessoas se sentem à vontade para relaxar e aproveitar a experiência sem estresse.\n\nVenha para uma experiência exclusiva, onde você se sente privilegiado. No camarote corporativo Global Hospitality, o espaço físico livre é a forma mais imediata e tangível de entregar essa sensação.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  { id: "m5-cozinha-de-chef", ref: "2026-12-18T13:16:43.790Z", em: "2026-12-18T15:00:00Z", legenda: "Sapucaí 2027: alta gastronomia premiada em todas as noites\n\nA alta gastronomia (do francês haute cuisine) está presente no camarote corporativo Global Hospitality, no setor 9. Nas mãos da Carmelita Gastronomia, venha viver o nível mais elevado e refinado da arte culinária. Ela vai muito além de apenas alimentar: trata-se de uma experiência sensorial completa, onde técnica, ingredientes, estética e serviço se unem em perfeição.\n\n• Ingredientes de excelência e raridade: seleção rigorosa de produtos frescos, sazonais e de origem controlada (como trufas, caviar, frutos do mar nobres, cortes especiais e vegetais orgânicos colhidos no ponto exato).\n\n• Técnica e precisão: domínio profundo tanto das técnicas clássicas (especialmente da escola francesa) quanto das contemporâneas (como cocção a vácuo/sous-vide, esferificações, espumas, defumações e reduções complexas).\n\n• Estética e apresentação: cada prato é montado como uma obra de arte, com equilíbrio de cores, texturas, temperaturas e volumes, servido em louças de design exclusivo.\n\n• Harmonia e equilíbrio de sabores: busca pela combinação perfeita entre doce, salgado, ácido, amargo e umami, muitas vezes estruturada em menus-degustação (várias etapas pequenas que contam uma história).\n\n• Harmonização de bebidas: acompanhamento curado por um sommelier, unindo os pratos a vinhos, champanhes, destilados ou bebidas não alcoólicas autorais que potencializam os sabores.\n\n• Serviço de hospitalidade impecável: equipe de salão altamente treinada, discreta, atenciosa e conhecedora de cada detalhe do menu, garantindo ritmo e conforto aos convidados.\n\nNo camarote corporativo Global Hospitality, o foco não é a quantidade, mas a qualidade absoluta, a criatividade do chef e a memorabilidade da experiência.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  { id: "c5-antes-da-avenida", ref: "2026-12-18T13:03:36.381Z", em: "2026-12-18T15:00:00Z", legenda: "Sapucaí: seu Carnaval começa na semana que antecede o evento\n\nO credenciamento é uma experiência à parte, localizado em um dos melhores hotéis da orla de Copacabana. Na semana que antecede o evento, você retira seu kit do camarote corporativo Global Hospitality num ambiente sofisticado, com atendimento personalizado. Nos salões do hotel, seu convidado customiza a camisa com paetês, plumas e recortes, criando uma peça exclusiva de passarela para brilhar na noite do evento.\n\nNo dia do evento, o hotel se transforma num meeting point, garantindo sua ida com conforto, tranquilidade e segurança ao evento, através das vans de luxo da Brummie Lines. Nosso meeting point tem a grande vantagem de estar geograficamente localizado no melhor e mais rápido acesso para o evento: Princesa Isabel, Túnel Santa Bárbara e, então, Sambódromo. A escolha deste meeting point foi devidamente pensada para agilizar as idas e voltas em uma cidade tomada pelos congestionamentos nesta época do Carnaval. Idas entre 20h e 24h e voltas a partir de 1h da manhã.\n\nNa chegada ao Sambódromo, você ainda conta com o desembarque na ida e o embarque na volta na passarela de acesso, bem em frente ao camarote Global Hospitality.\n\nSua empresa ainda tem a opção, mediante investimento à parte, de transporte privativo para o seu grupo, de qualquer lugar da cidade.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  { id: "c5-bar-setor-9", ref: "2026-12-18T12:42:34.239Z", em: "2026-12-18T15:00:00Z", legenda: "Camarote corporativo Global Hospitality: o bar premium da Marquês de Sapucaí! Não há nenhum igual.\n\nCom um conceito de serviço de bebidas que vai além do tradicional open bar ou bar comum, o bar premium do camarote foca em alta qualidade dos produtos, apresentação sofisticada e atendimento especializado. Priorizamos a experiência sensorial e a exclusividade.\n\n• Bebidas de primeira linha (top-shelf): uso exclusivo de destilados importados e marcas reconhecidas, como vodca Elyx, gin Beefeater, uísque Royal Salute e champanhe Perrier-Jouët.\n\n• Insumos frescos e artesanais: xaropes feitos na hora (Monin ou produção própria), frutas frescas selecionadas, ervas aromáticas, sucos naturais prensados a frio e especiarias de qualidade.\n\n• Gelo especial: uso de gelo cristalino, de alta densidade (que demora mais para derreter e não agua o drink), muitas vezes em formatos específicos, como esferas ou cubos grandes moldados.\n\n• Mixologia e carta personalizada: a presença de bartenders e mixologistas qualificados, que criam drinks autorais e reinterpretam clássicos (como Negroni, Moscow Mule, Gin Tônica e Old Fashioned) com técnicas avançadas (defumação, infusões, espumas artesanais).\n\n• Apresentação e copos adequados: cada bebida é servida na taça ou no copo correto (taças de cristal, copos baixos pesados, canecas de cobre), com guarnições elegantes e atenção à estética.\n\n• Estrutura e atendimento: o balcão tem um design diferenciado, que conversa com a decoração do ambiente, e a equipe é treinada em hospitalidade para oferecer um serviço ágil, cordial e sem filas.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  // 19/12: o Alexis pediu só a troca da primeira linha (o resto da legenda fica igual).
  { id: "m5-cozinha-de-chef", ref: "2026-12-18T22:19:10.701Z", em: "2026-12-19T12:00:00Z", legenda: "Sapucaí: arte culinária em todas as noites\n\nA alta gastronomia (do francês haute cuisine) está presente no camarote corporativo Global Hospitality, no setor 9. Nas mãos da Carmelita Gastronomia, venha viver o nível mais elevado e refinado da arte culinária. Ela vai muito além de apenas alimentar: trata-se de uma experiência sensorial completa, onde técnica, ingredientes, estética e serviço se unem em perfeição.\n\n• Ingredientes de excelência e raridade: seleção rigorosa de produtos frescos, sazonais e de origem controlada (como trufas, caviar, frutos do mar nobres, cortes especiais e vegetais orgânicos colhidos no ponto exato).\n\n• Técnica e precisão: domínio profundo tanto das técnicas clássicas (especialmente da escola francesa) quanto das contemporâneas (como cocção a vácuo/sous-vide, esferificações, espumas, defumações e reduções complexas).\n\n• Estética e apresentação: cada prato é montado como uma obra de arte, com equilíbrio de cores, texturas, temperaturas e volumes, servido em louças de design exclusivo.\n\n• Harmonia e equilíbrio de sabores: busca pela combinação perfeita entre doce, salgado, ácido, amargo e umami, muitas vezes estruturada em menus-degustação (várias etapas pequenas que contam uma história).\n\n• Harmonização de bebidas: acompanhamento curado por um sommelier, unindo os pratos a vinhos, champanhes, destilados ou bebidas não alcoólicas autorais que potencializam os sabores.\n\n• Serviço de hospitalidade impecável: equipe de salão altamente treinada, discreta, atenciosa e conhecedora de cada detalhe do menu, garantindo ritmo e conforto aos convidados.\n\nNo camarote corporativo Global Hospitality, o foco não é a quantidade, mas a qualidade absoluta, a criatividade do chef e a memorabilidade da experiência.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  { id: "c5-bar-setor-9", ref: "2026-12-18T22:15:55.854Z", em: "2026-12-19T12:00:00Z", legenda: "Camarote corporativo Global Hospitality e o bar premium da Marquês de Sapucaí! Não há nenhum igual.\n\nCom um conceito de serviço de bebidas que vai além do tradicional open bar ou bar comum, o bar premium do camarote foca em alta qualidade dos produtos, apresentação sofisticada e atendimento especializado. Priorizamos a experiência sensorial e a exclusividade.\n\n• Bebidas de primeira linha (top-shelf): uso exclusivo de destilados importados e marcas reconhecidas, como vodca Elyx, gin Beefeater, uísque Royal Salute e champanhe Perrier-Jouët.\n\n• Insumos frescos e artesanais: xaropes feitos na hora (Monin ou produção própria), frutas frescas selecionadas, ervas aromáticas, sucos naturais prensados a frio e especiarias de qualidade.\n\n• Gelo especial: uso de gelo cristalino, de alta densidade (que demora mais para derreter e não agua o drink), muitas vezes em formatos específicos, como esferas ou cubos grandes moldados.\n\n• Mixologia e carta personalizada: a presença de bartenders e mixologistas qualificados, que criam drinks autorais e reinterpretam clássicos (como Negroni, Moscow Mule, Gin Tônica e Old Fashioned) com técnicas avançadas (defumação, infusões, espumas artesanais).\n\n• Apresentação e copos adequados: cada bebida é servida na taça ou no copo correto (taças de cristal, copos baixos pesados, canecas de cobre), com guarnições elegantes e atenção à estética.\n\n• Estrutura e atendimento: o balcão tem um design diferenciado, que conversa com a decoração do ambiente, e a equipe é treinada em hospitalidade para oferecer um serviço ágil, cordial e sem filas.\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
  // 31/12: texto do Alexis para as Campeãs (pedido de 30/12). Revisão: "Outo" → Ouro, "série Especial" → Grupo Especial, crase, hífen, vírgulas.
  { id: "m6-sapucai-campeas", ref: "2026-12-30T14:44:10.270Z", em: "2026-12-31T12:00:00Z", legenda: "Depois das 5 noites das disputas entre as escolas da Série Ouro e do Grupo Especial, as 6 melhores voltam à Avenida.\n\nDepois das noites de disputa, com a apuração dos resultados da quarta-feira, a Sapucaí ainda guarda uma noite. No sábado, 13 de fevereiro, as seis escolas mais bem colocadas voltam à Avenida para o Desfile das Campeãs.\n\nÉ a noite de rever os grandes desfiles do ano, já sem a tensão das notas. A Viradouro, campeã de 2026, defende o título na terça-feira, 9 de fevereiro.\n\nExperiences do Francês leva a elite do empresariado nacional e internacional para o camarote corporativo Global Hospitality, no setor 9, para mais uma noite de muito brilho, colocando muito ritmo aos negócios!\n\nDesfiles de 2027: 7, 8 e 9 de fevereiro, e as Campeãs no dia 13. Fale com o Francês: (21) 98125-4099" },
];
