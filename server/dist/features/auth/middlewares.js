import { verifyToken } from '@/features/auth/utils/token.js';
export async function authenticate(request, reply) {
    const token = request.headers.authorization?.replace('Bearer ', '');
    if (!token) {
        return reply.code(401).send({ error: 'Missing authorization token' });
    }
    try {
        const decoded = verifyToken(token);
        request.user = decoded;
    }
    catch {
        return reply.code(401).send({ error: 'Invalid or expired token' });
    }
}
export function requireRole(requiredRole) {
    return async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: 'Authentication required' });
        }
        const roleOrder = { ADMIN: 3, PUBLISHER: 2, SUBSCRIBER: 1 };
        if (roleOrder[request.user.role] <
            roleOrder[requiredRole]) {
            return reply.code(403).send({ error: 'Insufficient permissions' });
        }
    };
}
//# sourceMappingURL=middlewares.js.map