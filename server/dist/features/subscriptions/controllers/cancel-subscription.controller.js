import { cancelSubscription } from '../services/cancel-subscription';
export async function cancelSubscriptionHandler(req, reply) {
    try {
        if (!req.user?.id)
            return reply.code(401).send({ error: 'Unauthorized' });
        const { id } = req.params;
        const isAdmin = req.user.role === 'ADMIN';
        const canceled = await cancelSubscription(id, req.user.id, isAdmin);
        reply.send(canceled);
    }
    catch (err) {
        if (err instanceof Error)
            return reply.code(400).send({ error: err.message });
        reply.code(500).send({ error: 'Internal server error' });
    }
}
//# sourceMappingURL=cancel-subscription.controller.js.map