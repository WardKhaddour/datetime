import { prisma } from '@/prisma-client';
export async function createComment(data) {
    return prisma.comment.create({
        data,
        include: {
            author: {
                select: { id: true, name: true, email: true },
            },
        },
    });
}
//# sourceMappingURL=create-comment.service.js.map