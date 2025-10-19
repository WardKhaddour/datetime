import { prisma } from '@/prisma-client'

export async function findMagazineById(id: string) {
  return prisma.magazine.findUnique({
    where: { id },
    include: { publisher: true },
  })
}

export async function findMagazineBySlug(slug: string) {
  return prisma.magazine.findUnique({
    where: { slug },
    include: { publisher: true, comments: true },
  })
}
