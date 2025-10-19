import { z } from 'zod';
export declare const magazineSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    coverImage: z.ZodAny;
    publisherId: z.ZodString;
}, z.core.$strip>;
export declare const updateMagazineSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    coverImage: z.ZodOptional<z.ZodAny>;
    publisherId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const magazineOutputSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    coverImage: z.ZodAny;
    publisherId: z.ZodString;
    id: z.ZodUUID;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, z.core.$strip>;
export type MagazineInput = z.infer<typeof magazineSchema>;
export type UpdateMagazineInput = z.infer<typeof updateMagazineSchema>;
export type MagazineOutput = z.infer<typeof magazineOutputSchema>;
//# sourceMappingURL=types.d.ts.map