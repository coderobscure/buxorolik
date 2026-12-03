// Bo‘lim ma’lumotlari tilga qarab: tuzilma (slug, rasm, koordinata, video) asosiy o‘zbekcha fayllardan,
// matn esa src/i18n/<til>/<bo‘lim>.ts dagi tarjimadan olinadi. Tarjimasi yo‘q yozuv o‘zbekcha qoladi.
import type { Entry, EntryText } from './entry';
import type { Lang } from '../i18n';
import { tarix } from './tarix';
import { yodgorliklar } from './yodgorliklar';
import { pirlar } from './pirlar';
import { allomalar } from './allomalar';
import { hunar } from './hunar';
import { bugun } from './bugun';

const BASE = { tarix, yodgorliklar, pirlar, allomalar, hunar, bugun };
export type Kind = keyof typeof BASE;

const tr = import.meta.glob<{ default: Record<string, EntryText> }>('../i18n/*/{tarix,yodgorliklar,pirlar,allomalar,hunar,bugun}.ts', { eager: true });

function localize(e: Entry, t?: EntryText): Entry {
  if (!t) return e;
  const { modelTitle, modelNote, address, linkLabels, ...text } = t;
  return {
    ...e,
    ...text,
    model: e.model && { ...e.model, title: modelTitle ?? e.model.title, note: modelNote ?? e.model.note },
    geo: e.geo && { ...e.geo, address: address ?? e.geo.address },
    links: e.links?.map((l, i) => ({ ...l, label: linkLabels?.[i] ?? l.label })),
  };
}

export function entries(kind: Kind, lang: Lang): Entry[] {
  const t = lang === 'uz' ? undefined : tr[`../i18n/${lang}/${kind}.ts`]?.default;
  return t ? BASE[kind].map((e) => localize(e, t[e.slug])) : BASE[kind];
}
