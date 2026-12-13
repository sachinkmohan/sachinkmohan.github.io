import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

const project = defineCollection({
  loader: file("src/data/projects.json"),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string(),
    slug: z.string(),
    liveSiteURL: z.string(),
    githubURL: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/data/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.string().date(),
    tags: z.array(z.string()),
    image: z.string().optional(),
  }),
});

const til = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/data/til" }),
  schema: z.object({
    title: z.string(),
    date: z.string().date(),
    category: z.string(),
    description: z.string().max(200).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/data/wiki" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
  }),
});

const app = defineCollection({
  loader: glob({ pattern: "*/app.md", base: "src/data/apps" }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    tagline: z.string().max(200),
    order: z.number().default(100),
    iosURL: z.string().optional(),
    androidURL: z.string().optional(),
    webURL: z.string().optional(),
    privacyURL: z.string().optional(),
  }),
});

export const collections = { project, blog, til, wiki, app };
