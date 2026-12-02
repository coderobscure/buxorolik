// Haqiqiy fotosuratlar: Wikimedia Commons'dan, ochiq litsenziyalar bilan.
// Fayllar: src/assets/photos/<kalit>.jpg. Muallif va litsenziya: photos.json (har bir rasm /rasmlar/ sahifasida ko‘rsatiladi).
import type { ImageMetadata } from 'astro';
import credits from './photos.json';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

// Rasm tavsifi (alt) — ekran o‘quvchilar va qidiruv tizimlari uchun
const alt = {
  'poi-kalon': 'Poi Kalon ansambli: Mir Arab madrasasi peshtoqi, moviy gumbazlar va Minorai Kalon',
  'minorai-kalon': 'Minorai Kalon va Kalon masjidining moviy gumbazi',
  'minora-tepasi': 'Minorai Kalonning yuqori qismi: naqshli g‘isht belbog‘lar va ravoqli mezana',
  'kalon-masjidi': 'Kalon masjidi hovlisi va koshinkor peshtoqi',
  'mir-arab': 'Mir Arab madrasasining koshinkor kirish peshtoqi',
  ark: 'Ark qal’asining baland devorlari',
  'ark-darvozasi': 'Ark qal’asining ikki minorali darvozasi',
  somoniylar: 'Ismoil Somoniy maqbarasi — naqshli pishiq g‘ishtdan qurilgan gumbazli bino',
  'labi-hovuz': 'Labi hovuz: hovuz, atrofidagi daraxtlar va madrasa binolari',
  'chor-minor': 'Chor Minor — to‘rt moviy gumbazli minora',
  'bolo-hovuz': 'Bolo hovuz masjidi: yog‘och ustunli ayvon va oldidagi hovuz',
  'magoki-attori': 'Magoki Attori masjidi — yer sathidan pastda joylashgan qadimiy bino',
  kokaldosh: 'Ko‘kaldosh madrasasining ichki hovlisi va hujralari',
  ulugbek: 'Buxorodagi Ulug‘bek madrasasining kirish peshtoqi',
  abdulazizxon: 'Abdulazizxon madrasasining rang-barang koshinli peshtoqi',
  'chashmai-ayub': 'Chashmai Ayub maqbarasi — konussimon gumbazli bino',
  'sitorai-mohi-xosa': 'Sitorai Mohi Xosa saroyi majmuasidagi bino va uning hovuzdagi aksi',
  naqshband: 'Bahouddin Naqshband majmuasidagi yog‘och ustunli ayvon',
  'nodir-devonbegi': 'Nodir devonbegi madrasasining peshtoqi',
  toqi: 'Toqi Sarrofon — gumbazli savdo toqi',
  suzani: 'Buxoro so‘zanasi kashtasidan parcha',
  kulolchilik: 'G‘ijduvon kulolchiligi: sirlangan rang-barang laganlar',
  zardozi: 'Zardo‘zlik pannosi: baxmal ustiga tilla iplar bilan tikilgan naqsh',
  misgarlik: 'Buxoro ustalari ishlagan naqshinkor mis choynak',
  boxarziy: 'Sayfiddin Boxarziy va Bayonqulixon maqbaralari',
  'imom-buxoriy': 'Imom al-Buxoriy maqbarasi (Samarqand viloyati, Xartang)',
  'ibn-sino': 'Ibn Sinoning “Tib qonunlari” asari qo‘lyozmasi (1052-yilda ko‘chirilgan nusxa)',
  'abu-hafs': 'Buxorodagi Abu Hafs Kabir maqbarasi',
  gijduvon: 'G‘ijduvondagi Ulug‘bek madrasasi — Abdulxoliq G‘ijduvoniy ziyoratgohi yonida',
  afrosiyob: '“Afrosiyob” tezyurar poyezdi vokzalda',
  buxdu: 'Buxoro davlat universiteti binosi',
} as const;

export type PhotoKey = keyof typeof alt;

export function photo(key: PhotoKey) {
  const file = files[`../assets/photos/${key}.jpg`];
  if (!file) throw new Error(`Rasm topilmadi: ${key}.jpg`);
  return { key, src: file.default, alt: alt[key], ...credits[key] };
}

export const allPhotos = (Object.keys(alt) as PhotoKey[]).map(photo);

// Tarix davri → sarlavha rasmi
export const eraPhoto: Record<string, PhotoKey> = {
  'qadimiy-buxoro': 'ark',
  'islom-nuri': 'magoki-attori',
  somoniylar: 'somoniylar',
  qoraxoniylar: 'minora-tepasi',
  'mogullar-bosqini': 'boxarziy',
  temuriylar: 'ulugbek',
  shayboniylar: 'mir-arab',
  ashtarxoniylar: 'nodir-devonbegi',
  'buxoro-amirligi': 'sitorai-mohi-xosa',
  'yigirmanchi-asr': 'ark-darvozasi',
  mustaqillik: 'labi-hovuz',
};
