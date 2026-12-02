// Matn ichidagi nomlarni ("Kalon masjidi", "Somoniylar davri …") tegishli sahifaga bog‘laydi
import { yodgorliklar } from './yodgorliklar';
import { allomalar } from './allomalar';
import { hunarlar } from './hunarlar';
import { bugun } from './bugun';

const norm = (s: string) => s.toLowerCase().replace(/[‘’ʻ']/g, '').trim();

const pages = [
  ...yodgorliklar.map((e) => ({ t: norm(e.title), href: `/yodgorliklar/${e.slug}/` })),
  ...allomalar.map((e) => ({ t: norm(e.title), href: `/allomalar/${e.slug}/` })),
  ...hunarlar.map((e) => ({ t: norm(e.title), href: `/hunar/${e.slug}/` })),
  ...bugun.map((e) => ({ t: norm(e.title), href: `/bugun/${e.slug}/` })),
];
// Davrlar matnda turlicha yoziladi — bosh so‘zlari bo‘yicha taniymiz
const eraKeys: Record<string, string> = {
  'qadimiy buxoro': 'qadimiy-buxoro', 'islom nuri': 'islom-nuri', 'somoniylar davri': 'somoniylar', 'qoraxoniylar davri': 'qoraxoniylar',
  'mogullar': 'mogullar-bosqini', 'temuriylar davri': 'temuriylar', 'shayboniylar davri': 'shayboniylar', 'ashtarxoniylar': 'ashtarxoniylar',
  'buxoro amirligi': 'buxoro-amirligi', 'xx asr': 'yigirmanchi-asr', 'mustaqillik davri': 'mustaqillik',
};
const extra: Record<string, string> = { hunarmandchilik: '/hunar/', 'kashtachilik': '/hunar/kashtachilik/', misgarlik: '/hunar/misgarlik/' };

export function linkFor(item: string, current: string): string | undefined {
  const n = norm(item);
  const era = Object.entries(eraKeys).find(([k]) => n.startsWith(k));
  const href =
    pages.find((p) => p.t === n)?.href ??
    extra[n] ??
    (era ? `/tarix/${era[1]}/` : undefined) ??
    pages.filter((p) => n.startsWith(p.t)).sort((a, b) => b.t.length - a.t.length)[0]?.href ??
    pages.find((p) => p.t.startsWith(n))?.href;
  return href && href !== current ? href : undefined;
}
