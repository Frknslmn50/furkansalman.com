import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Personal writing: film, books, history, psychology. Shown at /writing/.
const writing = defineCollection({
	loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			tags: z.array(z.string()),
			summary: z.string(),
			// Optional: set by the Notion→repo pipeline to override the URL slug.
			// When absent, the filename drives the route.
			slug: z.string().optional(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()),
		summary: z.string(),
		repoUrl: z.string().url(),
		// Controls display order on the Projects page. Lower number = appears first.
		order: z.number().int().nonnegative(),
		// Set to true to show this project on the homepage.
		featured: z.boolean().default(false),
	}),
});

export const collections = { writing, projects };
