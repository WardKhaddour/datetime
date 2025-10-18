import { z } from 'zod'

export const articleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  author: z.string().min(1, 'Author is required'),
  magazineId: z.string().uuid('Invalid magazine ID'),
  publishedAt: z.iso.datetime('Invalid publication date format'),
})

export const updateArticleSchema = articleSchema.partial()

export type ArticleInput = z.infer<typeof articleSchema>
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>
