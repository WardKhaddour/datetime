import { prisma } from '@/prisma-client';
export async function deleteMagazine(id) {
    return prisma.magazine.delete({ where: { id } });
}
//# sourceMappingURL=delete-magazine.service.js.map