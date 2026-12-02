// Batafsil sahifa (yodgorlik, alloma, hunar) uchun umumiy ma'lumot shakli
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
  kicker: string; // sana yoki soha
  photo: PhotoKey;
  summary: string; // kartochka va meta description uchun
  lead: string;
  facts: [string, string][];
  sections: { h: string; p: string[] }[];
  model?: Model3D; // boshqalar yasagan haqiqiy 3D skaner (bo'lsa)
  lists?: { h: string; items: string[] }[];
  manbalar: string[];
  links?: { label: string; url: string }[]; // havolali manbalar (bugungi ma'lumotlar uchun)
};
