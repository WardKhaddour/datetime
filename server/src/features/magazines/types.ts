import { z } from 'zod'

export const magazineSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  description: z.string().optional(),
  coverImage: z.any(),
  publisherId: z.string('Invalid publisher ID'),
})

export const updateMagazineSchema = magazineSchema.partial()

export const magazineOutputSchema = magazineSchema.extend({
  id: z.uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type MagazineInput = z.infer<typeof magazineSchema>
export type UpdateMagazineInput = z.infer<typeof updateMagazineSchema>
export type MagazineOutput = z.infer<typeof magazineOutputSchema>
