import { prisma, SubscriptionStatus } from '@/prisma-client'

export async function createSubscription({ userId }: { userId: string }) {
  return prisma.subscription.create({
    data: {
      userId,
      status: SubscriptionStatus.ACTIVE,
      startedAt: new Date(),
    },
    include: {
      user: { select: { id: true, email: true, name: true } },
    },
  })
}
