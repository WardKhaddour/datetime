import { Role } from '@/prisma-client';
import { FastifyRequest } from 'fastify';
import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
}, z.core.$strip>;
export interface AuthUser {
    id: string;
    email: string;
    role: Role;
}
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export interface AuthRequest extends FastifyRequest {
    user?: AuthUser;
}
//# sourceMappingURL=types.d.ts.map