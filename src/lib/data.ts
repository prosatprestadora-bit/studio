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

export const cosmicCalendarEvents = {
    "2024-08-01": [{ type: 'Trânsito', description: 'Marte entra em Gêmeos' }],
    "2024-08-04": [{ type: 'Lua', description: 'Lua Nova em Leão' }],
    "2024-08-12": [{ type: 'Trânsito', description: 'Mercúrio Retrógrado começa' }],
    "2024-08-19": [{ type: 'Lua', description: 'Lua Cheia em Aquário' }],
    "2024-08-28": [{ type: 'Trânsito', description: 'Vênus entra em Libra' }],
    "2024-09-02": [{ type: 'Lua', description: 'Lua Nova em Virgem' }],
    "2024-09-17": [{ type: 'Lua', description: 'Lua Cheia em Peixes (Eclipse Lunar)' }],
    "2024-09-22": [{ type: 'Trânsito', description: 'Sol entra em Libra' }],
};

export type CosmicCalendarEvent = {
    type: 'Trânsito' | 'Lua';
    description: string;
};
