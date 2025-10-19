import { FastifyPluginCallback } from 'fastify'
import { authenticate } from '../auth/middlewares'
import { cancelSubscriptionHandler } from './controllers/cancel-subscription.controller'
import { subscribeHandler } from './controllers/create-subscription.controller'
import { getSubscribtionsHandler } from './controllers/get-subscription.controller'

const subscriptionRoutes: FastifyPluginCallback = async fastify => {
  fastify.get(
    '',
    {
      preHandler: [authenticate],
    },
    getSubscribtionsHandler,
  )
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
