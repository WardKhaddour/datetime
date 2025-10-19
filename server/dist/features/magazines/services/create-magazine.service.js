import { prisma } from '@/prisma-client';
export async function createMagazine(magazine) {
    return prisma.magazine.create({
        data: magazine,
    });
}
//# sourceMappingURL=create-magazine.service.js.map