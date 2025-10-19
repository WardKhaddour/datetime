import { z } from 'zod';
export const commentSchema = z.object({
    content: z.string().min(1, 'Content cannot be empty'),
    magazineId: z.string('Invalid magazine ID'),
});
//# sourceMappingURL=types.js.map