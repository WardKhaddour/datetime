import { FastifyPluginCallback } from 'fastify'
import { authenticate } from '../auth/middlewares'
import { cancelSubscriptionHandler } from './controllers/cancel-subscription.controller'
import { subscribeHandler } from './controllers/create-subscription.controller'

const subscriptionRoutes: FastifyPluginCallback = async fastify => {
  fastify.post(
    '',
    {
      preHandler: [authenticate],
    },
    subscribeHandler,
  )

  fastify.delete(
    '/:id',
    { preHandler: [authenticate] },
    cancelSubscriptionHandler,
  )
}

export { subscriptionRoutes }
