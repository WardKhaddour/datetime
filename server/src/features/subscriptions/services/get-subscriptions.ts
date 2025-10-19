import { prisma } from '@/prisma-client'

export async function getSubscription({ userId }: { userId: string }) {
  return prisma.subscription.findMany({
    where: {
      userId,
    },
    include: {
      user: { select: { id: true, email: true, name: true } },
    },
  })
}
