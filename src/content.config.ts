import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    area: z.string(),                 // label shown on cards, e.g. "Data engineering"
    path: z.string(),                 // terminal-style path, e.g. "~/projects/govcon-etl"
    tags: z.array(z.enum(['ai', 'automation', 'data', 'infra'])),
    status: z.enum(['Shipped', 'In progress', 'Planned']),
    featured: z.boolean().default(false), // shows in the Home "Featured work" strip (keep to 3)
    order: z.number(),                // lower = earlier
    blurb: z.string(),
    shows: z.string(),
    stack: z.string(),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(), // live app; adds an "Open the live demo" button on the case study
    pending: z.string().optional(),   // text when there is no link yet
    shot: z.string().optional(),      // placeholder label for the screenshot slot
    caseStudy: z.boolean().default(false), // true = the Markdown body becomes /projects/<id>
  }),
});

export const collections = { projects };
