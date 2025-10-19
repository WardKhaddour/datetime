import { prisma } from '@/prisma-client';
export async function findMagazineById(id) {
    return prisma.magazine.findUnique({
        where: { id },
        include: { publisher: true },
    });
}
export async function findMagazineBySlug(slug) {
    return prisma.magazine.findUnique({
        where: { slug },
        include: { publisher: true },
    });
}
//# sourceMappingURL=get-magazine.service.js.map