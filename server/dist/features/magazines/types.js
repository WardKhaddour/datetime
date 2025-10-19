import { z } from 'zod';
export const magazineSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    slug: z.string().min(3, 'Slug must be at least 3 characters'),
    description: z.string().optional(),
    coverImage: z.any(),
    publisherId: z.string('Invalid publisher ID'),
});
export const updateMagazineSchema = magazineSchema.partial();
export const magazineOutputSchema = magazineSchema.extend({
    id: z.uuid(),
    createdAt: z.date(),
    updatedAt: z.date(),
});
//# sourceMappingURL=types.js.map