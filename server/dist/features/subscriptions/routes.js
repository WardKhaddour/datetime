import { authenticate } from '../auth/middlewares';
import { cancelSubscriptionHandler } from './controllers/cancel-subscription.controller';
import { subscribeHandler } from './controllers/create-subscription.controller';
const subscriptionRoutes = async (fastify) => {
    fastify.post('', {
        preHandler: [authenticate],
    }, subscribeHandler);
    fastify.delete('/:id', { preHandler: [authenticate] }, cancelSubscriptionHandler);
};
export { subscriptionRoutes };
//# sourceMappingURL=routes.js.map