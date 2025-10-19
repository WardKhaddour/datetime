import { getUserById } from '../services/get-user.service.js';
export async function meHandler(request, reply) {
    if (!request.user) {
        return reply.code(401).send({ error: 'Authentication required' });
    }
    try {
        const user = await getUserById(request.user.id);
        if (!user) {
            return reply.code(404).send({ error: 'User not found' });
        }
        return { user };
    }
    catch {
        reply.code(500).send({ error: 'Failed to fetch user profile' });
    }
}
//# sourceMappingURL=me.controller.js.map