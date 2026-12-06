// Voie A : contenus administrés dans le dépôt (Content Collections).
// Voie B : ces mêmes données viennent de Wix CMS via src/lib/wix/ ; seul l'adaptateur change.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cas' }),
  schema: z.object({
    title: z.string().max(80),
    client: z.string(),
    sector: z.string(),
    summary: z.string().max(200),
    /** Étude de cas conceptuelle (projet fictif) : affichée comme telle, jamais présentée comme une référence réelle */
    conceptual: z.boolean().default(false),
    order: z.number().int().default(0),
    publishedAt: z.coerce.date(),
  }),
});

export const collections = { cas };
