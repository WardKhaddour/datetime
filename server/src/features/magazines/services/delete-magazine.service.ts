import { prisma } from '@/prisma-client'

export async function deleteMagazine(id: string) {
  return prisma.magazine.delete({ where: { id } })
}
