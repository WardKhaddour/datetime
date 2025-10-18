import { Role } from '@/prisma-client'
import { FastifyRequest } from 'fastify'
import { z } from 'zod'

export const planCreateSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  priceCents: z.number().int().nonnegative(),
  periodDays: z.number().int().positive(),
  description: z.string().optional(),
})

export const planUpdateSchema = planCreateSchema.partial()

export const planResponseSchema = planCreateSchema.extend({
  id: z.string(),
  createdAt: z.string().optional(),
})
export const createSubscriptionSchema = z.object({
  planId: z.string().min(1),
})

export const subscribeResponseSchema = z.object({
  id: z.string(),
  userId: z.string(),
  status: z.string(),
  startedAt: z.string().optional(),
  endsAt: z.string().optional(),
  cancelledAt: z.string().optional(),
})

export type PlanCreateInput = z.infer<typeof planCreateSchema>
export type PlanUpdateInput = z.infer<typeof planUpdateSchema>
export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>

export interface AuthUser {
  id: string
  email?: string
  role?: Role
}

export interface AuthRequest extends FastifyRequest {
  user?: AuthUser
}
