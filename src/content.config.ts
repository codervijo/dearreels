// src/content.config.ts
// v1.B content surface. One collection per URL hub (/questions/, /guides/,
// /essays/) — the collection name IS the hub path segment, so
// src/pages/[hub]/[slug].astro can render all three. See docs/seo-plan.md.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const page = z.object({
  // <title> tag (the "| Dearreels" suffix is added by SeoHead)
  title: z.string().max(60),
  description: z.string().max(160),
  h1: z.string(),
  eyebrow: z.string(),
  // one-line teaser for hub/related cards
  summary: z.string(),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  // ordering on hub pages / related lists
  order: z.number().default(100),
  // v1.F: one imagemill image per page (docs/images-v1F.csv). Shown under the
  // H1 and used as og:image; without it the page falls back to hero-parent.jpg.
  // Style rule: docs/CLAUDE.md "Images".
  image: z
    .object({
      src: z.string().regex(/^\/images\/[a-z0-9-]+\.(webp|jpg|png)$/),
      alt: z.string().min(10),
      width: z.number().default(1536),
      height: z.number().default(1024),
    })
    .optional(),
});

const collection = (hub: string) =>
  defineCollection({
    loader: glob({ pattern: "*.md", base: `./src/content/${hub}` }),
    schema: page,
  });

export const collections = {
  questions: collection("questions"),
  guides: collection("guides"),
  essays: collection("essays"),
};
