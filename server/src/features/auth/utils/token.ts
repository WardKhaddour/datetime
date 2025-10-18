import { Role } from '@/prisma-client'
import jwt from 'jsonwebtoken'

export function generateToken(user: {
  id: string
  email: string
  role: string
}): string {
  const JWT_SECRET = process.env.JWT_SECRET!
  const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

  // @ts-expect-error unable to import expiresIn type
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN },
  )
}

export function verifyToken(token: string): {
  id: string
  email: string
  role: Role
} {
  const JWT_SECRET = process.env.JWT_SECRET!

  return jwt.verify(token, JWT_SECRET) as {
    id: string
    email: string
    role: Role
  }
}
