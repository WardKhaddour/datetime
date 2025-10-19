import { Role } from '@/prisma-client'
import { FastifyRequest, RouteGenericInterface } from 'fastify'
import { z } from 'zod'

export const commentSchema = z.object({
  content: z.string().min(1, 'Content cannot be empty'),
  magazineId: z.string('Invalid magazine ID'),
})

export interface AuthUser {
  id: string
  email: string
  role: Role
}

export interface AuthRequest<
  T extends RouteGenericInterface = RouteGenericInterface,
> extends FastifyRequest<T> {
  user?: AuthUser
}

export type CommentInput = z.infer<typeof commentSchema>
