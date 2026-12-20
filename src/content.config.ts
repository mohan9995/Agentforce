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
