import { prisma } from '@/prisma-client';
export async function getUserById(id) {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
        },
    });
}
//# sourceMappingURL=get-user.service.js.map