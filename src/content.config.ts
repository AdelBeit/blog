import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./_posts" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string().optional(),
    coverImage: z.string().optional(),
    date: z.coerce.date(),
    author: z.object({ name: z.string(), picture: z.string() }),
    ogImage: z.object({ url: z.string() }).optional(),
    tags: z
      .string()
      .transform((tags) => tags.split(",").map((tag) => tag.trim()))
      .default([]),
    hiddenFields: z
      .string()
      .transform((fields) => fields.split(",").map((field) => field.trim()))
      .default([]),
  }),
});

export const collections = { posts };
