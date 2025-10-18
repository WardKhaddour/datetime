import { FastifyReply, FastifyRequest } from 'fastify'
import { listMagazines } from '../services/list-magazines.service'

export async function listMagazinesHandler(
  req: FastifyRequest<{ Querystring: { skip: string; take: string } }>,
  reply: FastifyReply,
) {
  const { skip, take } = req.query || {}
  const mags = await listMagazines({
    skip: Number(skip) || 0,
    take: Number(take) || 20,
  })
  reply.send(mags)
}
