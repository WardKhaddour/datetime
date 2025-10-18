import { Role } from '@/prisma-client'
import { FastifyRequest } from 'fastify'
import { z } from 'zod'

export const registerSchema = z.object({
  email: z.email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string(),
})

export const loginSchema = z.object({
  email: z.email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
})

export interface AuthUser {
  id: string
  email: string
  role: Role
}

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export interface AuthRequest extends FastifyRequest {
  user?: AuthUser
}
