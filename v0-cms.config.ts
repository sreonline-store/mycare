import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    locations: defineCollection({
      label: 'Branch locations',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        area: z.string().min(1),
        phone: z.string().min(1),
        address: z.string().min(1),
        mapsUrl: z.string().url(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
