import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// Список страниц для поисковиков, как был во Framer. Новый кейс попадает сюда сам.
export const GET: APIRoute = async ({ site }) => {
  const pages = ["", "about", ...(await getCollection("cases")).map((entry) => entry.id)];
  const urls = pages.map((page) => `<url><loc>${new URL(page, site)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
};
