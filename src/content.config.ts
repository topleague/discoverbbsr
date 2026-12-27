import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/* Reads the existing posts as they are; only maps their fields to the theme's names. */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.preprocess(
      (raw) => {
        const data = raw as Record<string, any>;
        const categories: string[] = data.categories ?? [];
        const main = ["places", "editorials", "guest-articles", "documentaries", "people"];
        return {
          ...data,
          categories,
          category: categories.find((c) => main.includes(c)) ?? categories[0] ?? "city-info",
          excerpt: data.excerpt ?? "",
          author: "editorial",
          thumbnail: data.coverUrl ? `../../../public${data.coverUrl}` : "../../assets/hero-mist.jpg",
          thumbnailAlt: data.title,
        };
      },
      z.object({
        title: z.string(),
        excerpt: z.string(),
        seoTitle: z.string().optional(),
        seoDescription: z.string().optional(),
        canonical: z.url().optional(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        readingTime: z.number().int().positive().optional(),
        category: z.string(),
        categories: z.array(z.string()),
        tags: z.array(z.string()).default([]),
        author: z.string(),
        thumbnail: image(),
        thumbnailAlt: z.string(),
        imageCredit: z
          .object({ caption: z.string().optional(), author: z.string(), authorUrl: z.url(), source: z.string(), sourceUrl: z.url() })
          .optional(),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
      }),
    ),
});

export const collections = { blog };
