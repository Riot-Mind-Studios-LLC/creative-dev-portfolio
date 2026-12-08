import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";
import { blogTagNames } from "./data/blogTags";

const blog = defineCollection({
  loader: glob({ pattern: "src/content/blog/**/*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(65),
      slug: z.string(),
      description: z.string().max(160),
      image: image(),
      pubDate: z.date(),
      isDraft: z.boolean().optional(),
      author: z.string(), // plain-text author name, e.g. "Adrian Velazquez"
      tags: z.array(z.enum(blogTagNames)).default([]), // names from src/data/blogTags.ts
    }),
});

// projects now live in src/data/projects.ts
export const collections = { blog };
