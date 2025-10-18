import { prisma } from '@/prisma-client'

export async function listComments(magazineId: string) {
  return await prisma.comment.findMany({
    where: { magazineId },
    include: {
      author: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: 'desc' },
  })
}
