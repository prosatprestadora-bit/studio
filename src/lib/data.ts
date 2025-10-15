export const mysticalLibraryArticles = [
  {
    slug: 'introduction-to-tarot',
    title: 'An Introduction to Tarot Reading',
    category: 'Tarot',
    summary: 'Learn the basics of tarot, from the Major and Minor Arcana to simple spreads for beginners.',
    imageId: 'tarot-reading',
  },
  {
    slug: 'healing-with-crystals',
    title: 'The Power of Healing Crystals',
    category: 'Crystals',
    summary: 'Discover how to choose, cleanse, and use crystals like amethyst, rose quartz, and clear quartz for healing and intention setting.',
    imageId: 'crystal-collection',
  },
  {
    slug: 'understanding-zodiac-signs',
    title: 'Understanding the 12 Zodiac Signs',
    category: 'Astrology',
    summary: 'A deep dive into the characteristics, strengths, and weaknesses of each of the twelve zodiac signs.',
    imageId: 'zodiac-wheel',
  },
  {
    slug: 'working-with-moon-phases',
    title: 'Working with the Phases of the Moon',
    category: 'Lunar Cycles',
    summary: 'Harness the energy of the lunar cycle, from the new moon for setting intentions to the full moon for release.',
    imageId: 'moon-phases',
  },
  {
    slug: 'what-are-planetary-transits',
    title: 'What are Planetary Transits?',
    category: 'Astrology',
    summary: 'Explore how the movement of planets in the sky impacts your personal birth chart and daily life.',
    imageId: 'planetary-alignment',
  },
    {
    slug: 'basics-of-palmistry',
    title: 'The Basics of Palmistry',
    category: 'Divination',
    summary: 'Uncover the secrets hidden in your hands. An introduction to reading the major lines and mounts.',
    imageId: 'palmistry-hand',
  },
];

export type MysticalLibraryArticle = typeof mysticalLibraryArticles[0];

export const cosmicCalendarEvents = {
    "2024-08-01": [{ type: 'Transit', description: 'Mars enters Gemini' }],
    "2024-08-04": [{ type: 'Moon', description: 'New Moon in Leo' }],
    "2024-08-12": [{ type: 'Transit', description: 'Mercury Retrograde begins' }],
    "2024-08-19": [{ type: 'Moon', description: 'Full Moon in Aquarius' }],
    "2024-08-28": [{ type: 'Transit', description: 'Venus enters Libra' }],
    "2024-09-02": [{ type: 'Moon', description: 'New Moon in Virgo' }],
    "2024-09-17": [{ type: 'Moon', description: 'Full Moon in Pisces (Lunar Eclipse)' }],
    "2024-09-22": [{ type: 'Transit', description: 'Sun enters Libra' }],
};

export type CosmicCalendarEvent = {
    type: 'Transit' | 'Moon';
    description: string;
};
