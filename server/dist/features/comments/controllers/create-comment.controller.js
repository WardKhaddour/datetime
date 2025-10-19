import { createComment } from '../services/create-comment.service';
import { commentSchema } from '../types';
export async function createCommentHandler(req, reply) {
    try {
        if (!req.user?.id) {
            return reply.code(401).send({ error: 'Unauthorized' });
        }
        const parsed = commentSchema.parse({
            ...(req.body || {}),
            magazineId: req.params.magazineId,
        });
        const comment = await createComment({
            ...parsed,
            authorId: req.user.id,
        });
        reply.code(201).send(comment);
    }
    catch (err) {
        if (err instanceof Error) {
            reply.code(400).send({ error: err.message });
        }
        else {
            reply.code(500).send({ error: 'Internal server error' });
        }
    }
}
//# sourceMappingURL=create-comment.controller.js.map