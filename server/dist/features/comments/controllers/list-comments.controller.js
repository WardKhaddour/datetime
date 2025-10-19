import { listComments } from '../services/list-comments.service';
export async function listCommentsHandler(req, reply) {
    try {
        const { magazineId } = req.params;
        const comments = await listComments(magazineId);
        reply.send(comments);
    }
    catch {
        reply.code(500).send({ error: 'Failed to fetch comments' });
    }
}
//# sourceMappingURL=list-comments.controller.js.map