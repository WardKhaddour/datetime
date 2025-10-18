import { FastifyPluginCallback } from 'fastify'
import { authenticate } from '../auth/middlewares'
import { createCommentHandler } from './controllers/create-comment.controller'
import { deleteCommentHandler } from './controllers/delete-comment.controller'
import { listCommentsHandler } from './controllers/list-comments.controller'

const commentRoutes: FastifyPluginCallback = async fastify => {
  fastify.post<{ Params: { magazineId: string } }>(
    '/magazines/:magazineId/comments',
    { preHandler: authenticate },
    createCommentHandler,
  )

  fastify.get<{ Params: { magazineId: string } }>(
    '/magazines/:magazineId/comments',
    { preHandler: authenticate },
    listCommentsHandler,
  )

  fastify.delete(
    '/comments/:id',
    { preHandler: authenticate },
    deleteCommentHandler,
  )
}

export { commentRoutes }
