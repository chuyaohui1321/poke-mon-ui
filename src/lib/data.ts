import { Pokemon } from '@/types';

export const SAMPLE_POKEMON: Pokemon[] = [
  {
    id: 1,
    name: 'Bulbasaur',
    types: ['grass', 'poison'],
    description: 'A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.',
  },
  {
    id: 4,
    name: 'Charmander',
    types: ['fire'],
    description: 'Known as the Lizard Pokémon. It has a preference for hot things.',
  },
  {
    id: 7,
    name: 'Squirtle',
    types: ['water'],
    description: 'Known as the Tiny Turtle Pokémon. The shell is not merely used for protection.',
  },
  {
    id: 25,
    name: 'Pikachu',
    types: ['electric'],
    description: 'When it is angered, it immediately discharges the energy stored in the sacs in its cheeks.',
  },
  {
    id: 133,
    name: 'Eevee',
    types: ['normal'],
    description: 'Eevee has an unstable genetic makeup that suddenly mutates due to the environment in which it lives.',
  },
  {
    id: 143,
    name: 'Snorlax',
    types: ['normal'],
    description: 'Known for its very docile nature. In fact, its favorite thing to do is nothing.',
  },
  {
    id: 149,
    name: 'Dragonite',
    types: ['dragon', 'flying'],
    description: 'It can circle the globe in just 16 hours. It is a kindhearted Pokémon.',
  },
  {
    id: 150,
    name: 'Mewtwo',
    types: ['psychic'],
    description: 'It was created by a scientist after years of horrific gene splicing and DNA engineering experiments.',
  },
];

export const TYPE_NAMES: Record<string, string> = {
  normal: '普通',
  fire: '火',
  water: '水',
  electric: '电',
  grass: '草',
  ice: '冰',
  fighting: '格斗',
  poison: '毒',
  ground: '地面',
  flying: '飞行',
  psychic: '超能力',
  bug: '虫',
  rock: '岩石',
  ghost: '幽灵',
  dragon: '龙',
  dark: '恶',
  steel: '钢',
  fairy: '妖精',
};

export const POKEDEX_THEME = {
  primaryColor: '#FF0000',
  secondaryColor: '#3B4CCA',
  accentColor: '#FFDE00',
  borderRadius: '12px',
};
