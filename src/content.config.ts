import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Languages a snippet can be highlighted as. Add one here (any Shiki language id) before using it,
// so a typo fails content validation with a clear message instead of failing the build in Shiki.
const snippetLangs = ['text', 'sql', 'ruby', 'erb', 'typescript', 'tsx', 'javascript', 'json', 'yaml', 'bash'] as const;

// One Markdown file per project in src/content/projects/.
// Frontmatter holds the card fields; the Markdown body is the longer
// description shown when a "More projects" card is opened.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      pitch: z.string(),
      year: z.string(),
      kind: z.string().optional(),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      // Lower numbers come first within their section.
      order: z.number(),
      // Featured projects get the large "Current work" layout, and need a screenshot or a snippet.
      featured: z.boolean().default(false),
      role: z.string().optional(),
      built: z.string().optional(),
      hardest: z.string().optional(),
      next: z.string().optional(),
      // Path relative to the Markdown file, e.g. ../../assets/screenshots/vgm-list.png
      screenshot: image().optional(),
      screenshotAlt: z.string().optional(),
      // Shown in place of a screenshot when there isn't one.
      snippet: z
        .object({
          code: z.string(),
          lang: z.enum(snippetLangs).default('text'),
          caption: z.string().optional(),
          href: z.string().optional(),
        })
        .optional(),
    }).refine((p) => !p.featured || p.screenshot || p.snippet, {
      message: 'A featured project needs a `screenshot` or a `snippet`.',
      path: ['featured'],
    }),
});

export const collections = { projects };
