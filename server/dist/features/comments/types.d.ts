import { Role } from '@/prisma-client';
import { FastifyRequest, RouteGenericInterface } from 'fastify';
import { z } from 'zod';
export declare const commentSchema: z.ZodObject<{
    content: z.ZodString;
    magazineId: z.ZodString;
}, z.core.$strip>;
export interface AuthUser {
    id: string;
    email: string;
    role: Role;
}
export interface AuthRequest<T extends RouteGenericInterface = RouteGenericInterface> extends FastifyRequest<T> {
    user?: AuthUser;
}
export type CommentInput = z.infer<typeof commentSchema>;
//# sourceMappingURL=types.d.ts.map