// Batafsil sahifa (davr, yodgorlik, pir, alloma, hunar, bugungi mavzu) uchun umumiy ma'lumot shakli
import type { PhotoKey } from './photos';

export type Model3D = {
  uid: string; // Sketchfab model identifikatori
  poster: string; // src/assets/models/<poster>.jpg
  title: string;
  author: string;
  license: string;
  note: string;
};

export type Entry = {
  slug: string;
  title: string;
  kicker: string; // sana, davr yoki soha
  photo: PhotoKey;
  summary: string; // kartochka va meta description uchun
  lead: string;
  facts: [string, string][];
  sections: { h: string; p: string[] }[];
  timeline?: [string, string][]; // aniq sanalar (tarix davrlari uchun)
  model?: Model3D; // boshqalar yasagan haqiqiy 3D skaner (bo'lsa)
  gallery?: PhotoKey[]; // qo'shimcha suratlar
  geo?: { lat: number; lon: number; address: string }; // xaritadagi o'rni
  video?: { id: string; title: string; channel: string }; // YouTube video (bo'lsa)
  lists?: { h: string; items: string[] }[];
  manbalar: string[];
  links?: { label: string; url: string }[]; // havolali manbalar (bugungi ma'lumotlar uchun)
};

// Tarjima fayllaridagi shakl: faqat matn. Tuzilma (slug, rasm, koordinata, havola manzili) asosiy fayldan olinadi.
export type EntryText = {
  title: string;
  kicker: string;
  summary: string;
  lead: string;
  facts: [string, string][];
  sections: { h: string; p: string[] }[];
  timeline?: [string, string][];
  lists?: { h: string; items: string[] }[];
  manbalar: string[];
  modelTitle?: string;
  modelNote?: string;
  address?: string;
  linkLabels?: string[];
};
