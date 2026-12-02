import { defineConfig } from 'astro/config';

export default defineConfig({
  // SEO uchun: canonical, sitemap va Open Graph shu manzildan yasaladi.
  site: 'https://buxorolik.uz',
  // Har sahifa bitta manzilda (oxirida "/" bilan) — qidiruv tizimi ikki nusxa deb ko‘rmasin
  trailingSlash: 'always',
});
