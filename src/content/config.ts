import { defineCollection, z } from 'astro:content';

const sourceSchema = z.object({
  id: z.string(),
  publication: z.string(),
  headline: z.string(),
  date: z.string(),
  author: z.string().optional(),
  url: z.string().url(),
  sourceType: z.enum([
    'Supreme Court Judgment',
    'Government Document',
    'Parliamentary Record',
    'Regulatory Filing',
    'Press Release',
    'Original Interview',
    'Investigative Report',
    'News Report',
    'Legal Analysis',
    'Academic / Research',
    'Reference Archive',
  ]),
});

const evidenceItemSchema = z.object({
  id: z.string(),
  classification: z.enum([
    'VERIFIED FACT',
    'REPORTED CLAIM',
    'ALLEGATION',
    'OFFICIAL RESPONSE',
    'UNVERIFIED',
  ]),
  summary: z.string(),
  sourceId: z.string(),
});

export const collections = {
  investigations: defineCollection({
    type: 'content',
    schema: z.object({
      title: z.string(),
      subtitle: z.string(),
      category: z.enum([
        'Press freedom',
        'Human rights',
        'Parliamentary affairs',
        'Judiciary',
        'Economic policy',
        'Student movements',
        'Political accountability',
      ]),
      publishedDate: z.string(),
      updatedDate: z.string().optional(),
      readingTime: z.string(),
      author: z.string().default('Editorial Research Desk'),
      featured: z.boolean().default(false),
      featuredOrder: z.number().optional(),
      photoSlug: z.string(),
      photoCaption: z.string(),
      institutions: z.array(z.string()).default([]),
      keyFigures: z.array(z.string()).default([]),
      keyDates: z.array(z.string()).default([]),
      relatedSlugs: z.array(z.string()).default([]),
      evidenceLedger: z.array(evidenceItemSchema).default([]),
      sources: z.array(sourceSchema).default([]),
      correctionNote: z.string().optional(),
    }),
  }),
};
