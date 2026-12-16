import { defineCollection } from 'astro:content'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'
import { z } from 'astro/zod'

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      // 記事 (src/content/docs/posts/<year>/<n>.md) 用のフロントマター
      extend: z.object({
        date: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
      }),
    }),
  }),
}
