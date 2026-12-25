import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Add a post: drop a .md file in src/content/blog. The filename becomes the URL: /blogs/<filename>/ */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      metaTitle: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(), updatedDate: z.coerce.date().optional(),
      image: image(),
      imageAlt: z.string(),
      category: z.enum(['Dishes', 'Ordering', 'Kitchen notes', 'Occasions', 'Eating well']),
    }),
});

export const collections = { blog };
