import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// видео лежит в public/, size — его ширина и высота в пикселях (чтобы место под него было сразу)
const video = z.object({ video: z.string(), size: z.tuple([z.number(), z.number()]) });
const link = z.tuple([z.string(), z.string()]); // [текст, адрес]

// Кейсы: один файл src/content/<адрес>.md на кейс. Из имени файла получается адрес страницы: tweek.md → /tweek
const cases = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      title: z.string(),
      description: z.string(),
      icon: image(),
      category: z.string(),
      years: z.string(),
      headline: z.string(),
      stats: z.array(z.object({ value: z.string(), label: z.string(), link: link.optional() })),
      info: z.array(z.tuple([z.string(), z.string()])),
      link: link.optional(),
      // по списку на каждый раздел: картинка во всю ширину, видео или пара [левая, правая]
      media: z.array(z.array(z.union([image(), video, z.tuple([z.union([image(), video]), z.union([image(), video])])]))),
      previous: z.string(),
      next: z.string(),
    }),
});

export const collections = { cases };
