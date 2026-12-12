import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    cliente: z.string(),
    setor: z.string(),
    cidade: z.string(),
    titulo: z.string(),
    resumo: z.string(),
    servico: z.string(),
    prazo: z.string(),
    ordem: z.number(),
    numeros: z.array(z.object({ valor: z.string(), rotulo: z.string() })),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    autor: z.string(),
    leitura: z.string(),
  }),
});

export const collections = { cases, insights };
