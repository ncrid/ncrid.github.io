import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every entry carries both languages. A missing translation fails the build.
const both = <T extends z.ZodTypeAny>(shape: T) => z.object({ id: shape, en: shape });
const item = z.object({ title: z.string(), text: z.string() });

const solutions = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/solutions' }),
  schema: z.object({
    order: z.number(),
    text: both(
      z.object({
        name: z.string(),
        summary: z.string(),
        intro: z.array(z.string()),
        scope: z.array(item),
        fits: z.array(z.string()),
      }),
    ),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/products' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    status: z.enum(['development', 'available']),
    // Exactly one product should be featured: it gets the large panel on the home page.
    featured: z.boolean().default(false),
    // Optional drawing or screenshot. Put images in public/products/.
    illustration: z.enum(['console']).optional(),
    image: z.string().optional(),
    text: both(
      z.object({
        category: z.string(),
        tagline: z.string(),
        summary: z.string(),
        intro: z.array(z.string()),
        // Everything below is optional: a section only appears when it has content.
        capabilities: z.array(item).default([]),
        flow: z.array(item).default([]),
        detections: z.array(item.extend({ scene: z.enum(['people', 'zone', 'fire', 'vehicle', 'animal', 'line']) })).default([]),
        features: z.array(item.extend({ visual: z.enum(['floorplan', 'zones', 'evidence']), points: z.array(z.string()) })).default([]),
        groups: z.array(z.object({ title: z.string(), items: z.array(item) })).default([]),
        modules: z.object({ base: z.array(z.string()), addons: z.array(z.string()) }).optional(),
        offer: z.array(item).default([]),
        offerNote: z.string().optional(),
        uses: z.array(item).default([]),
      }),
    ),
  }),
});

export const collections = { solutions, products };
