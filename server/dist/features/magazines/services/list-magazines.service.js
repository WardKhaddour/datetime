import { prisma } from '@/prisma-client';
export async function listMagazines({ skip = 0, take = 20, }) {
    return prisma.magazine.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
    });
}
//# sourceMappingURL=list-magazines.service.js.map