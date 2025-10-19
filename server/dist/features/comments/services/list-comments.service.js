import { prisma } from '@/prisma-client';
export async function listComments(magazineId) {
    return await prisma.comment.findMany({
        where: { magazineId },
        include: {
            author: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
    });
}
//# sourceMappingURL=list-comments.service.js.map