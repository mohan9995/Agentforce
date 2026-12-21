import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

// Common frontmatter fields
const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  author: z.string().default("Agentforce Hub Expert"),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().default("General"),
  faqs: z.array(faqSchema).optional(),
  related: z.array(z.string()).optional(),
  featured: z.boolean().default(false),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]).optional(),
  coverImage: z.string().optional(),
});

// Define collections using the Glob Loader
const tutorials = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/tutorials" }),
  schema: baseSchema,
});

const prompts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/prompts" }),
  schema: baseSchema.extend({
    systemPrompt: z.string().optional(),
    userPrompt: z.string().optional(),
    inputs: z.array(z.object({ name: z.string(), desc: z.string() })).optional(),
  }),
});

const actions = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/actions" }),
  schema: baseSchema.extend({
    actionType: z.enum(["MCP", "Flow", "Apex", "REST", "External Service"]),
    inputs: z.array(z.object({ name: z.string(), type: z.string(), desc: z.string() })).optional(),
    outputs: z.array(z.object({ name: z.string(), type: z.string(), desc: z.string() })).optional(),
  }),
});

const architecture = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/architecture" }),
  schema: baseSchema,
});

const releases = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/releases" }),
  schema: baseSchema.extend({
    version: z.string(),
    type: z.enum(["Major", "Minor", "Patch"]),
  }),
});

const interview = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/interview" }),
  schema: baseSchema.extend({
    topic: z.string(),
    difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
  schema: baseSchema,
});

export const collections = {
  tutorials,
  prompts,
  actions,
  architecture,
  releases,
  interview,
  blog,
};
