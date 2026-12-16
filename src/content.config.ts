import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD');

const supportRecord = z.object({
	platform: z.enum(['codex', 'claude-code', 'opencode-v2']),
	surface: z.string().min(1),
	status: z.enum(['supported', 'unsupported', 'unconfirmed']),
	checkedVersion: z.string().min(1),
	checkedAt: isoDate,
	sourceIds: z.array(z.string()).min(1),
	details: z.string().optional(),
	conditions: z.string().optional(),
	alternative: z.string().optional(),
	introducedIn: z.string().optional(),
	verifiedOn: z.string().optional(),
	syntax: z.string().optional(),
});

const docsContentSchema = docsSchema({
	extend: z.object({
	kind: z.enum(['module', 'concept', 'feature', 'scenario', 'guide', 'platform', 'comparison']),
	module: z.enum([
		'fundamentals',
		'commands',
		'context',
		'instructions',
		'skills',
		'tools-mcp',
		'orchestration',
		'automation',
		'workflow',
		'best-practices',
		'scenarios',
	]).optional(),
	updatedAt: isoDate,
	summary: z.array(z.string().min(1)).min(2).max(3),
	tags: z.array(z.string().min(1)).min(1).max(4),
	related: z.array(z.string()).default([]),
	sources: z.array(z.string()).default([]),
	draft: z.boolean().default(false),
	aliases: z.array(z.string()).default([]),
	support: z.array(supportRecord).optional(),
	primaryPlatform: z.enum(['codex', 'claude-code', 'opencode']).optional(),
	primaryVersion: z.string().min(1).optional(),
	features: z.array(z.string()).default([]),
	}),
});

export const collections = {
	docs: defineCollection({
		loader: glob({ pattern: '**/*.{md,mdx}', base: './content/docs' }),
		schema: docsContentSchema,
	}),
};
