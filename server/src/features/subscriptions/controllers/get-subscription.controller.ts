import { FastifyReply } from 'fastify'
import { getSubscription } from '../services/get-subscriptions'
import { AuthRequest } from '../types'

export async function getSubscribtionsHandler(
  req: AuthRequest,
  reply: FastifyReply,
) {
  try {
    if (!req.user?.id) return reply.code(401).send({ error: 'Unauthorized' })

    const sub = await getSubscription({
      userId: req.user.id,
    })
    reply.code(200).send(sub)
  } catch (err) {
    if (err instanceof Error)
      return reply.code(400).send({ error: err.message })
    reply.code(500).send({ error: 'Internal server error' })
  }
}
