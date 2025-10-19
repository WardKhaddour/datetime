import { z } from 'zod';
export declare const articleSchema: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodString;
    author: z.ZodString;
    magazineId: z.ZodString;
    publishedAt: z.ZodISODateTime;
}, z.core.$strip>;
export declare const updateArticleSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    author: z.ZodOptional<z.ZodString>;
    magazineId: z.ZodOptional<z.ZodString>;
    publishedAt: z.ZodOptional<z.ZodISODateTime>;
}, z.core.$strip>;
export type ArticleInput = z.infer<typeof articleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
//# sourceMappingURL=types.d.ts.map