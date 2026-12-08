import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const datum = z.coerce.date();

const ausstellungen = defineCollection({
  loader: file('src/data/ausstellungen.yaml'),
  schema: z
    .object({
      id: z.string().regex(/^[a-z0-9-]+$/, 'id: nur a–z, 0–9 und Bindestrich'),
      titel: z.string().min(1),
      von: datum,
      bis: datum.optional(),
      art: z.enum(['einzel', 'duo', 'gruppe', 'messe', 'offene-ateliers', 'projekt']),
      ort: z.string().optional(),
      adresse: z.string().optional(),
      stadt: z.string(),
      mit: z.array(z.string()).optional(),
      kurator: z.string().optional(),
      text: z.string().optional(),
      bild: z.string().url().optional(),
      link: z.string().url().optional(),
      pruefen: z.array(z.string()).optional(),
    })
    // Datenprüfung: Ende darf nicht vor dem Beginn liegen.
    .refine((a) => !a.bis || a.bis >= a.von, {
      message: '„bis“ liegt vor „von“',
      path: ['bis'],
    }),
});

const werke = defineCollection({
  loader: file('src/data/werke.yaml'),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    titel: z.string().min(1),
    serie: z.string().optional(),
    technik: z.string().optional(),
    masse: z.string().optional(),
    jahr: z.number().int().optional(),
    bild: z.string().url(),
    verkauf: z.enum(['verfuegbar', 'reserviert', 'verkauft', 'nicht-verkaeuflich']),
    preis: z.number().positive().optional(),
    shop: z.boolean().default(false),
    zahlungslink: z.string().url().optional(),
  }),
});

export const collections = { ausstellungen, werke };
