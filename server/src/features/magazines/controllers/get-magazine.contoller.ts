import { FastifyReply, FastifyRequest } from 'fastify'
import { findMagazineBySlug } from '../services/get-magazine.service'

export async function getMagazineHandler(
  req: FastifyRequest<{ Params: { slug: string } }>,
  reply: FastifyReply,
) {
  const slug = req.params.slug
  const mag = await findMagazineBySlug(slug)
  if (!mag) return reply.code(404).send({ error: 'Magazine not found' })
  reply.send(mag)
}
