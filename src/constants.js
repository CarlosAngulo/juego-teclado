export const GAME_WIDTH = window.innerWidth;
export const GAME_HEIGHT = window.innerHeight;

export const SCORES = {
  TOP_HIT: 10,
  BOTTOM_PENALTY: 5,
  ERROR_PENALTY: 5,
};

export const GROUND_HEIGHT = 20;
export const INPUT_THRESHOLD = 100; // ms for rapid fire detection

export const LEVELS = [
  {
    level: 1,
    letters: 'AFDS',
    speed: 2, // pixels per frame approx, or we can use duration
    duration: 5000, // ms to fall from top to bottom
    spawnRate: 1700, // ms between spawns
    totalItems: 30,
    simultaneous: 1,
    type: 'sphere'
  },
  {
    level: 2,
    letters: 'JKLÑ',
    duration: 5000,
    spawnRate: 1500,
    totalItems: 30,
    simultaneous: 1,
    type: 'sphere'
  },
  {
    level: 3,
    letters: 'ASDFGC',
    duration: 5000,
    spawnRate: 1500,
    totalItems: 30,
    simultaneous: 1,
    type: 'sphere'
  },
  {
    level: 4,
    letters: 'JKLÑHN',
    duration: 5000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 1,
    type: 'sphere'
  },
  {
    level: 5,
    letters: 'ASDFGHJKLÑ',
    duration: 5000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 6,
    letters: 'QWERTY',
    duration: 4000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 7,
    letters: 'YUIOP',
    duration: 4000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 8,
    letters: 'QWERTYASDFG',
    duration: 3000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 9,
    letters: 'YUIOPHJKLÑ',
    duration: 3000,
    spawnRate: 1200,
    totalItems: 30,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 10,
    letters: 'ZXCVBNM',
    duration: 3000,
    spawnRate: 1200,
    totalItems: 40,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 11,
    letters: 'NMJKLÑYUIOP',
    duration: 3000,
    spawnRate: 1200,
    totalItems: 40,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 12,
    letters: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',
    duration: 3000,
    spawnRate: 1200,
    totalItems: 40,
    simultaneous: 2,
    type: 'sphere'
  },
  {
    level: 13,
    letters: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', // For word generation
    duration: 4000,
    spawnRate: 2000,
    totalItems: 50,
    simultaneous: 1,
    type: 'rectangle' // Words
  }
];

export const WORDS_LEVEL = [
  'SOL', 'LUZ', 'MAR', 'PAN', 'DOS', 'TRES', 'REY', 'LEY', 'VOZ', 'PAZ',
  'OLA', 'RIO', 'MES', 'DIA', 'AÑO', 'HOY', 'VER', 'SER', 'DAR', 'IR', 'LA',
  'EL', 'LAS', 'UN', 'UNA', 'UNO', 'UNOS', 'UNAS', 'UNA', 'UNO', 'UNOS', 'UNAS',
  'TOM', 'NEW', 'OLD', 'GOD', 'DIOS', 'WOW', 'HOLA', 'MAMA', 'PAPA', 'SOY', 'NO',
  'SI', 'QUE', 'VIDA', 'COME', 'MIRA', 'FEO', 'CASA', 'SACO', 'XIM', 'ZERO', 'HOY'
];
