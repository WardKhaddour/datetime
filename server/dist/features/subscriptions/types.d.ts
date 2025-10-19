import { Role } from '@/prisma-client';
import { FastifyRequest } from 'fastify';
import { z } from 'zod';
export declare const planCreateSchema: z.ZodObject<{
    name: z.ZodString;
    slug: z.ZodString;
    priceCents: z.ZodNumber;
    periodDays: z.ZodNumber;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const planUpdateSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    priceCents: z.ZodOptional<z.ZodNumber>;
    periodDays: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export declare const planResponseSchema: z.ZodObject<{
    name: z.ZodString;
    slug: z.ZodString;
    priceCents: z.ZodNumber;
    periodDays: z.ZodNumber;
    description: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    createdAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const createSubscriptionSchema: z.ZodObject<{
    planId: z.ZodString;
}, z.core.$strip>;
export declare const subscribeResponseSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    status: z.ZodString;
    startedAt: z.ZodOptional<z.ZodString>;
    endsAt: z.ZodOptional<z.ZodString>;
    cancelledAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PlanCreateInput = z.infer<typeof planCreateSchema>;
export type PlanUpdateInput = z.infer<typeof planUpdateSchema>;
export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;
export interface AuthUser {
    id: string;
    email?: string;
    role?: Role;
}
export interface AuthRequest extends FastifyRequest {
    user?: AuthUser;
}
//# sourceMappingURL=types.d.ts.map