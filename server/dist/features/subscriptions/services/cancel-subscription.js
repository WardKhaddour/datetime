import { prisma, SubscriptionStatus } from '@/prisma-client';
export async function cancelSubscription(id, userId, isAdmin = false) {
    const sub = await prisma.subscription.findUnique({ where: { id } });
    if (!sub)
        throw new Error('Subscription not found');
    if (!isAdmin && sub.userId !== userId)
        throw new Error('Not allowed');
    return prisma.subscription.update({
        where: { id },
        data: {
            status: SubscriptionStatus.CANCELLED,
            cancelledAt: new Date(),
        },
    });
}
//# sourceMappingURL=cancel-subscription.js.map