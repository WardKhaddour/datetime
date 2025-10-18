import { prisma } from '@/prisma-client'

export async function listMagazines({
  skip = 0,
  take = 20,
}: {
  skip?: number
  take?: number
}) {
  return prisma.magazine.findMany({
    skip,
    take,
    orderBy: { createdAt: 'desc' },
  })
}
