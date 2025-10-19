export declare function createSubscription({ userId }: {
    userId: string;
}): Promise<{
    user: {
        id: string;
        email: string;
        name: string | null;
    };
} & {
    id: string;
    userId: string;
    status: import("@/prisma-client").$Enums.SubscriptionStatus;
    startedAt: Date;
    endsAt: Date | null;
    cancelledAt: Date | null;
}>;
//# sourceMappingURL=create-subscription.d.ts.map