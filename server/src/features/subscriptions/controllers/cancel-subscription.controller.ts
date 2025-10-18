import { FastifyReply } from 'fastify'
import { cancelSubscription } from '../services/cancel-subscription'
import { AuthRequest } from '../types'

export async function cancelSubscriptionHandler(
  req: AuthRequest,
  reply: FastifyReply,
) {
  try {
    if (!req.user?.id) return reply.code(401).send({ error: 'Unauthorized' })

    const { id } = req.params as { id: string }
    const isAdmin = req.user.role === 'ADMIN'
    const canceled = await cancelSubscription(id, req.user.id, isAdmin)
    reply.send(canceled)
  } catch (err) {
    if (err instanceof Error)
      return reply.code(400).send({ error: err.message })
    reply.code(500).send({ error: 'Internal server error' })
  }
}
