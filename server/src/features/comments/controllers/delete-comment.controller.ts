import { prisma } from '@/prisma-client'
import { FastifyReply } from 'fastify'
import { AuthRequest } from '../types'

export async function deleteCommentHandler(
  req: AuthRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = req.params as { id: string }

    const comment = await prisma.comment.findUnique({ where: { id } })

    if (!comment) return reply.code(404).send({ error: 'Comment not found' })
    if (comment.authorId !== req.user?.id && req.user?.role !== 'ADMIN') {
      return reply.code(403).send({ error: 'Forbidden' })
    }

    await prisma.comment.delete({ where: { id } })
    reply.send({ message: 'Comment deleted successfully' })
  } catch {
    reply.code(500).send({ error: 'Internal server error' })
  }
}
