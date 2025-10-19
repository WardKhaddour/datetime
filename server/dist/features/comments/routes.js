import { authenticate } from '../auth/middlewares';
import { createCommentHandler } from './controllers/create-comment.controller';
import { deleteCommentHandler } from './controllers/delete-comment.controller';
import { listCommentsHandler } from './controllers/list-comments.controller';
const commentRoutes = async (fastify) => {
    fastify.post('/magazines/:magazineId/comments', { preHandler: authenticate }, createCommentHandler);
    fastify.get('/magazines/:magazineId/comments', { preHandler: authenticate }, listCommentsHandler);
    fastify.delete('/comments/:id', { preHandler: authenticate }, deleteCommentHandler);
};
export { commentRoutes };
//# sourceMappingURL=routes.js.map