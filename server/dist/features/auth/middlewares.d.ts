import { FastifyReply } from 'fastify';
import { AuthRequest } from './types.js';
export declare function authenticate(request: AuthRequest, reply: FastifyReply): Promise<undefined>;
export declare function requireRole(requiredRole: string): (request: AuthRequest, reply: FastifyReply) => Promise<undefined>;
//# sourceMappingURL=middlewares.d.ts.map