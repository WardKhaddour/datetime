export declare function cancelSubscription(id: string, userId: string, isAdmin?: boolean): Promise<{
    id: string;
    userId: string;
    status: import("@/prisma-client").$Enums.SubscriptionStatus;
    startedAt: Date;
    endsAt: Date | null;
    cancelledAt: Date | null;
}>;
//# sourceMappingURL=cancel-subscription.d.ts.map