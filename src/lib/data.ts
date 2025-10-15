export const mysticalLibraryArticles = [
  {
    slug: 'introduction-to-mysticism',
    title: 'Navegando no Misticismo: Um Guia para Iniciantes',
    category: 'Misticismo',
    summary: 'Mergulhe no mundo do misticismo. Este guia explora as práticas fundamentais, a história e as maneiras de integrar a sabedoria mística em sua vida diária para uma maior consciência espiritual.',
    imageId: 'mystical-symbols',
  },
  {
    slug: 'introduction-to-tarot',
    title: 'Uma Introdução à Leitura de Tarô',
    category: 'Tarô',
    summary: 'Aprenda o básico do tarô, desde os Arcanos Maiores e Menores até tiragens simples para iniciantes.',
    imageId: 'tarot-reading',
  },
  {
    slug: 'healing-with-crystals',
    title: 'O Poder dos Cristais de Cura',
    category: 'Cristais',
    summary: 'Descubra como escolher, limpar e usar cristais como ametista, quartzo rosa e quartzo transparente para cura e definição de intenções.',
    imageId: 'crystal-collection',
  },
  {
    slug: 'understanding-zodiac-signs',
    title: 'Entendendo os 12 Signos do Zodíaco',
    category: 'Astrologia',
    summary: 'Um mergulho profundo nas características, pontos fortes e fracos de cada um dos doze signos do zodíaco.',
    imageId: 'zodiac-wheel',
  },
  {
    slug: 'working-with-moon-phases',
    title: 'Trabalhando com as Fases da Lua',
    category: 'Ciclos Lunares',
    summary: 'Utilize a energia do ciclo lunar, desde a lua nova para definir intenções até a lua cheia para liberação.',
    imageId: 'moon-phases',
  },
  {
    slug: 'what-are-planetary-transits',
    title: 'O que são Trânsitos Planetários?',
    category: 'Astrologia',
    summary: 'Explore como o movimento dos planetas no céu impacta seu mapa astral pessoal e sua vida diária.',
    imageId: 'planetary-alignment',
  },
    {
    slug: 'basics-of-palmistry',
    title: 'O Básico da Quiromancia',
    category: 'Adivinhação',
    summary: 'Descubra os segredos escondidos em suas mãos. Uma introdução à leitura das principais linhas e montes.',
    imageId: 'palmistry-hand',
  },
];

export type MysticalLibraryArticle = typeof mysticalLibraryArticles[0];

export const zodiacSigns = [
  {
    name: 'Áries',
    dateRange: '21 de Março - 19 de Abril',
    element: 'Fogo',
    description: 'Conhecido por sua coragem, determinação e energia. Arianos são pioneiros e líderes naturais, sempre prontos para um novo desafio. Impulsivos e competitivos, eles trazem paixão a tudo o que fazem.',
  },
  {
    name: 'Touro',
    dateRange: '20 de Abril - 20 de Maio',
    element: 'Terra',
    description: 'Taurinos são confiáveis, pacientes e práticos. Amantes do conforto e da beleza, eles buscam segurança e estabilidade. Podem ser teimosos, mas também são incrivelmente leais e dedicados.',
  },
  {
    name: 'Gêmeos',
    dateRange: '21 de Maio - 20 de Junho',
    element: 'Ar',
    description: 'Geminianos são curiosos, adaptáveis e ótimos comunicadores. Com uma mente ágil e sociável, adoram aprender e trocar ideias. Sua dualidade os torna versáteis, mas também podem ser inconstantes.',
  },
  {
    name: 'Câncer',
    dateRange: '21 de Junho - 22 de Julho',
    element: 'Água',
    description: 'Cancerianos são intuitivos, emocionais e protetores. Profundamente ligados à família e ao lar, eles são carinhosos e empáticos. Sua sensibilidade os torna compassivos, mas também vulneráveis a mágoas.',
  },
  {
    name: 'Leão',
    dateRange: '23 de Julho - 22 de Agosto',
    element: 'Fogo',
    description: 'Leoninos são criativos, generosos e cheios de autoconfiança. Líderes natos com um coração caloroso, eles adoram ser o centro das atenções. São leais e dramáticos, com um talento para o espetáculo.',
  },
  {
    name: 'Virgem',
    dateRange: '23 de Agosto - 22 de Setembro',
    element: 'Terra',
    description: 'Virginianos são práticos, analíticos e trabalhadores. Com uma atenção meticulosa aos detalhes, eles buscam a perfeição. São leais, gentis e podem ser críticos, mas sempre com a intenção de ajudar.',
  },
  {
    name: 'Libra',
    dateRange: '23 de Setembro - 22 de Outubro',
    element: 'Ar',
    description: 'Librianos são cooperativos, diplomáticos e amantes da paz. Com um forte senso de justiça, eles buscam harmonia e equilíbrio em todos os relacionamentos. São sociáveis, charmosos e podem ser indecisos.',
  },
  {
    name: 'Escorpião',
    dateRange: '23 de Outubro - 21 de Novembro',
    element: 'Água',
    description: 'Escorpianos são engenhosos, corajosos e passionais. Com uma natureza intensa e magnética, eles são amigos verdadeiros e determinados. Podem ser desconfiados, mas sua lealdade é inabalável.',
  },
  {
    name: 'Sagitário',
    dateRange: '22 de Novembro - 21 de Dezembro',
    element: 'Fogo',
    description: 'Sagitarianos são generosos, idealistas e têm um grande senso de humor. Amantes da liberdade e da aventura, eles buscam conhecimento e novas experiências. São otimistas, mas podem prometer mais do que conseguem entregar.',
  },
  {
    name: 'Capricórnio',
    dateRange: '22 de Dezembro - 19 de Janeiro',
    element: 'Terra',
    description: 'Capricornianos são responsáveis, disciplinados e têm autocontrole. Com uma natureza prática e ambiciosa, eles são mestres do planejamento. Podem parecer sérios, mas têm um senso de humor sutil.',
  },
  {
    name: 'Aquário',
    dateRange: '20 de Janeiro - 18 de Fevereiro',
    element: 'Ar',
    description: 'Aquarianos são progressistas, originais e independentes. Com uma mente humanitária, eles lutam por causas justas. Podem parecer distantes, mas são amigos leais e visionários.',
  },
  {
    name: 'Peixes',
    dateRange: '19 de Fevereiro - 20 de Março',
    element: 'Água',
    description: 'Piscianos são compassivos, artísticos e intuitivos. Com uma alma gentil e sonhadora, eles são profundamente empáticos. Sua sabedoria e conexão com o espiritual os tornam guias naturais.',
  },
];

export type ZodiacSign = typeof zodiacSigns[0];
