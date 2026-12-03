// To‘rt til: o‘zbekcha (asosiy, manzilda prefikssiz), ruscha /ru/, inglizcha /en/, arabcha /ar/ (o‘ngdan chapga)
import uz from './uz/ui';

export const LANGS = ['uz', 'ru', 'en', 'ar'] as const;
export type Lang = (typeof LANGS)[number];
export type Ui = typeof uz;

export const LANG_NAMES: Record<Lang, string> = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English', ar: 'العربية' };
export const LANG_SHORT: Record<Lang, string> = { uz: 'UZ', ru: 'RU', en: 'EN', ar: 'AR' };
export const OG_LOCALE: Record<Lang, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US', ar: 'ar_AR' };
export const dirOf = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');

/** Manzildan tilni aniqlaydi: /ru/tarix/ → ru, /tarix/ → uz */
export const langOf = (pathname: string): Lang => LANGS.find((l) => l !== 'uz' && (pathname === `/${l}` || pathname.startsWith(`/${l}/`))) ?? 'uz';
/** Til prefiksisiz yo‘l: /ru/tarix/ → /tarix/ */
export const bare = (pathname: string) => { const l = langOf(pathname); return l === 'uz' ? pathname : pathname.slice(l.length + 1) || '/'; };
/** Shu tildagi manzil: to('ru', '/tarix/') → /ru/tarix/ */
export const to = (lang: Lang, path: string) => (lang === 'uz' ? path : `/${lang}${path}`);
/** getStaticPaths uchun: o‘zbekcha — prefikssiz (undefined) */
export const langParam = (l: Lang) => (l === 'uz' ? undefined : l);

const all = import.meta.glob<{ default: Ui }>('./*/ui.ts', { eager: true });
/** Interfeys matnlari; tarjima fayli bo‘lmasa — o‘zbekcha */
export const ui = (lang: Lang): Ui => all[`./${lang}/ui.ts`]?.default ?? uz;
