// Sayt bo‘limlari: manzildagi nomi, ma’lumot manbai va ko‘rinishi. Matnlari tilga qarab src/i18n/<til>/ui.ts → sections dan olinadi.
import type { PhotoKey } from './photos';

export const SECTIONS = [
  { key: 'tarix', path: 'tarix', vt: 'davr', schema: 'Article', rows: true, photo: 'ark-darvozasi' },
  { key: 'yodgorliklar', path: 'yodgorliklar', vt: 'yod', schema: 'TouristAttraction', rows: false, photo: 'chor-minor' },
  { key: 'pirlar', path: 'yetti-pir', vt: 'pir', schema: 'TouristAttraction', rows: false, photo: 'naqshband' },
  { key: 'allomalar', path: 'allomalar', vt: 'all', schema: 'Article', rows: false, photo: 'ibn-sino' },
  { key: 'hunar', path: 'hunar', vt: 'hun', schema: 'Article', rows: false, photo: 'suzani' },
  { key: 'bugun', path: 'bugun', vt: 'bug', schema: 'Article', rows: false, photo: 'afrosiyob' },
] as const satisfies readonly { key: string; path: string; vt: string; schema: 'Article' | 'TouristAttraction'; rows: boolean; photo: PhotoKey }[];

export type Section = (typeof SECTIONS)[number];

// "Yetti pir" bo‘limi sahifasidagi umumiy video (O‘zbekiston turizm qo‘mitasi kanali)
export const PIRLAR_VIDEO = { id: '6K3dr30uHls', title: '7 saints of Bukhara', channel: 'Uzbekistan Travel' };
