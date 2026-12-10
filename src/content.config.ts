import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const articleSchema = z.object({
  title: z.string(),
  seoTitle: z.string(),
  description: z.string(),
  url: z.string(),
  category: z.enum([
    'recommend',
    'brand-review',
    'route',
    'ip',
    'protocol',
    'client',
    'device',
    'tutorial',
  ]),
  categoryLabel: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  targetWordCount: z.number().default(10000),
  brandSlug: z.string().optional(),
  updatedAt: z.string().default('2026-12-10'),
  publishedAt: z.string().default('2026-12-10'),
  author: z.string().default('梯子助手编辑部'),
  readingNote: z.string().optional(),
  faqs: z.array(faqItemSchema).default([]),
  howtoSteps: z
    .array(
      z.object({
        name: z.string(),
        text: z.string(),
      })
    )
    .default([]),
  relatedUrls: z.array(z.string()).default([]),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleSchema,
});

export const collections = { articles };
