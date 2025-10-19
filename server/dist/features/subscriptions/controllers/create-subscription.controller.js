import { createSubscription } from '../services/create-subscription';
export async function subscribeHandler(req, reply) {
    try {
        if (!req.user?.id)
            return reply.code(401).send({ error: 'Unauthorized' });
        const sub = await createSubscription({
            userId: req.user.id,
        });
        reply.code(201).send(sub);
    }
    catch (err) {
        if (err instanceof Error)
            return reply.code(400).send({ error: err.message });
        reply.code(500).send({ error: 'Internal server error' });
    }
}
//# sourceMappingURL=create-subscription.controller.js.map