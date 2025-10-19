import { prisma } from '@/prisma-client';
export async function updateMagazine(id, data) {
    return prisma.magazine.update({ where: { id }, data });
}
//# sourceMappingURL=update-magazine.service.js.map