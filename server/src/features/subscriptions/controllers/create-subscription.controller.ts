import { FastifyReply } from 'fastify'
import { createSubscription } from '../services/create-subscription'
import { AuthRequest } from '../types'

export async function subscribeHandler(req: AuthRequest, reply: FastifyReply) {
  try {
    if (!req.user?.id) return reply.code(401).send({ error: 'Unauthorized' })

    const sub = await createSubscription({
      userId: req.user.id,
    })
    reply.code(201).send(sub)
  } catch (err) {
    if (err instanceof Error)
      return reply.code(400).send({ error: err.message })
    reply.code(500).send({ error: 'Internal server error' })
  }
}
