import { FastifyReply, FastifyRequest } from 'fastify'
import { deleteMagazine } from '../services/delete-magazine.service'

export async function deleteMagazineHandler(
  req: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  try {
    const id = req.params.id
    await deleteMagazine(id)
    reply.code(204).send()
  } catch (err) {
    if (err instanceof Error) {
      reply.code(400).send({ error: err.message })
    } else {
      reply.code(500).send({ error: 'Internal server error' })
    }
  }
}
