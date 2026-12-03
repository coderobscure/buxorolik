// Haqiqiy fotosuratlar: Wikimedia Commons'dan, ochiq litsenziyalar bilan.
// Fayllar: src/assets/photos/<kalit>.jpg. Muallif va litsenziya: photos.json (har bir rasm /rasmlar/ sahifasida ko‘rsatiladi).
// Rasm tavsiflari (alt) tilga qarab src/i18n/<til>/ui.ts dagi `photos` bo‘limidan olinadi.
import type { ImageMetadata } from 'astro';
import credits from './photos.json';
import { ui, type Lang, type Ui } from '../i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export type PhotoKey = keyof Ui['photos'];

export function photo(key: PhotoKey, lang: Lang = 'uz') {
  const file = files[`../assets/photos/${key}.jpg`];
  if (!file) throw new Error(`Rasm topilmadi: ${key}.jpg`);
  return { key, src: file.default, alt: ui(lang).photos[key] ?? ui('uz').photos[key], ...credits[key] };
}

export const allPhotos = (lang: Lang) => (Object.keys(ui('uz').photos) as PhotoKey[]).map((k) => photo(k, lang));
