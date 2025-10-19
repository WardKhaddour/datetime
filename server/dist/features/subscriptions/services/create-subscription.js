import { prisma, SubscriptionStatus } from '@/prisma-client';
export async function createSubscription({ userId }) {
    return prisma.subscription.create({
        data: {
            userId,
            status: SubscriptionStatus.ACTIVE,
            startedAt: new Date(),
        },
        include: {
            user: { select: { id: true, email: true, name: true } },
        },
    });
}
//# sourceMappingURL=create-subscription.js.map