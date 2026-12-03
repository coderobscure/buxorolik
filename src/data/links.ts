// Matn ichidagi nomlarni ("Kalon masjidi", "Somoniylar davri …") shu tildagi tegishli sahifaga bog‘laydi
import { entries } from './content';
import { SECTIONS } from './sections';
import { to, type Lang } from '../i18n';

const norm = (s: string) => s.toLowerCase().replace(/[‘’ʻ'`]/g, '').trim();

// O‘zbekcha matnda davrlar turlicha yoziladi — bosh so‘zlari bo‘yicha taniymiz
const eraKeys: Record<string, string> = {
  'qadimiy buxoro': 'qadimiy-buxoro', 'islom nuri': 'islom-nuri', 'somoniylar davri': 'somoniylar', 'qoraxoniylar davri': 'qoraxoniylar',
  'mogullar': 'mogullar-bosqini', 'temuriylar davri': 'temuriylar', 'shayboniylar davri': 'shayboniylar', 'ashtarxoniylar': 'ashtarxoniylar',
  'buxoro amirligi': 'buxoro-amirligi', 'xx asr': 'yigirmanchi-asr', 'mustaqillik davri': 'mustaqillik',
};

const cache = new Map<Lang, { t: string; href: string }[]>();
const pagesOf = (lang: Lang) => {
  if (!cache.has(lang)) cache.set(lang, SECTIONS.flatMap((s) => entries(s.key, lang).map((e) => ({ t: norm(e.title), href: to(lang, `/${s.path}/${e.slug}/`) }))));
  return cache.get(lang)!;
};

export function linkFor(item: string, current: string, lang: Lang): string | undefined {
  const n = norm(item), pages = pagesOf(lang);
  const era = lang === 'uz' ? Object.entries(eraKeys).find(([k]) => n.startsWith(k)) : undefined;
  const href =
    pages.find((p) => p.t === n)?.href ??
    (era ? `/tarix/${era[1]}/` : undefined) ??
    pages.filter((p) => n.startsWith(p.t)).sort((a, b) => b.t.length - a.t.length)[0]?.href ??
    pages.find((p) => p.t.startsWith(n))?.href;
  return href && href !== current ? href : undefined;
}
