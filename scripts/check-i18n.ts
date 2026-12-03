// Tarjimalar to‘liqligini tekshiradi: har bir til asosiy (o‘zbekcha) ma’lumot bilan bir xil tuzilmada bo‘lishi kerak.
// Ishlatish:  node --experimental-strip-types scripts/check-i18n.ts [ru en ar]
import { tarix } from '../src/data/tarix.ts';
import { yodgorliklar } from '../src/data/yodgorliklar.ts';
import { pirlar } from '../src/data/pirlar.ts';
import { allomalar } from '../src/data/allomalar.ts';
import { hunar } from '../src/data/hunar.ts';
import { bugun } from '../src/data/bugun.ts';
import uz from '../src/i18n/uz/ui.ts';

const BASE: Record<string, any[]> = { tarix, yodgorliklar, pirlar, allomalar, hunar, bugun };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['ru', 'en', 'ar'];
let errors = 0;
const err = (m: string) => { errors++; console.log('  ✗', m); };
const load = async (p: string) => { try { return (await import(p)).default; } catch (e: any) { err(`${p}: ${String(e.message).split('\n')[0]}`); } };
const str = (v: unknown, where: string) => { if (typeof v !== 'string' || !v.trim()) err(`${where}: bo‘sh yoki matn emas`); };

// Interfeys matnlari: kalitlar va ro‘yxat uzunliklari o‘zbekcha bilan bir xil
function shape(a: any, b: any, where: string) {
  if (typeof a === 'string') return str(b, where);
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return err(`${where}: ${a.length} ta bo‘lishi kerak, ${Array.isArray(b) ? b.length : 'ro‘yxat emas'}`);
    return a.forEach((x, i) => shape(x, b[i], `${where}[${i}]`));
  }
  for (const k of Object.keys(a)) (b && k in b) ? shape(a[k], b[k], `${where}.${k}`) : err(`${where}.${k}: yo‘q`);
  for (const k of Object.keys(b ?? {})) if (!(k in a)) err(`${where}.${k}: ortiqcha kalit`);
}

for (const lang of langs) {
  console.log(`\n== ${lang}`);
  const before = errors;
  const ui = await load(`../src/i18n/${lang}/ui.ts`);
  if (ui) shape(uz, ui, 'ui');
  let same = 0;
  for (const [kind, base] of Object.entries(BASE)) {
    const tr = await load(`../src/i18n/${lang}/${kind}.ts`);
    if (!tr) continue;
    for (const k of Object.keys(tr)) if (!base.some((e) => e.slug === k)) err(`${kind}.${k}: bunday slug yo‘q`);
    for (const e of base) {
      const t = tr[e.slug], w = `${kind}.${e.slug}`;
      if (!t) { err(`${w}: tarjima yo‘q`); continue; }
      for (const f of ['title', 'kicker', 'summary', 'lead']) { str(t[f], `${w}.${f}`); if (t[f] === e[f] && e[f].length > 25) same++; }
      const pairs = (a: any[], b: any, name: string) => {
        if (!Array.isArray(b) || a.length !== b.length) return err(`${w}.${name}: ${a.length} ta bo‘lishi kerak, ${Array.isArray(b) ? b.length : 'yo‘q'}`);
        b.forEach((x: any, i: number) => { str(x?.[0], `${w}.${name}[${i}][0]`); str(x?.[1], `${w}.${name}[${i}][1]`); });
      };
      pairs(e.facts, t.facts, 'facts');
      if (e.timeline) pairs(e.timeline, t.timeline, 'timeline'); else if (t.timeline) err(`${w}.timeline: ortiqcha`);
      if (!Array.isArray(t.sections) || t.sections.length !== e.sections.length) err(`${w}.sections: ${e.sections.length} ta bo‘lishi kerak`);
      else e.sections.forEach((s: any, i: number) => {
        str(t.sections[i].h, `${w}.sections[${i}].h`);
        if (!Array.isArray(t.sections[i].p) || t.sections[i].p.length !== s.p.length) err(`${w}.sections[${i}].p: ${s.p.length} ta xatboshi bo‘lishi kerak`);
        else t.sections[i].p.forEach((p: any, j: number) => str(p, `${w}.sections[${i}].p[${j}]`));
      });
      const bl = e.lists ?? [], tl = t.lists ?? [];
      if (bl.length !== tl.length) err(`${w}.lists: ${bl.length} ta bo‘lishi kerak, ${tl.length}`);
      else bl.forEach((l: any, i: number) => { str(tl[i].h, `${w}.lists[${i}].h`); if (tl[i].items?.length !== l.items.length) err(`${w}.lists[${i}].items: ${l.items.length} ta bo‘lishi kerak`); });
      if (!Array.isArray(t.manbalar) || t.manbalar.length !== e.manbalar.length) err(`${w}.manbalar: ${e.manbalar.length} ta bo‘lishi kerak`);
      if (e.model) { str(t.modelTitle, `${w}.modelTitle`); str(t.modelNote, `${w}.modelNote`); }
      if (e.geo) str(t.address, `${w}.address`);
      if (e.links && t.linkLabels?.length !== e.links.length) err(`${w}.linkLabels: ${e.links.length} ta bo‘lishi kerak`);
    }
  }
  console.log(errors === before ? `  ✓ to‘liq${same ? ` (ogohlantirish: ${same} ta matn o‘zbekchadan o‘zgarmagan)` : ''}` : `  ${errors - before} ta xato`);
}
process.exit(errors ? 1 : 0);
