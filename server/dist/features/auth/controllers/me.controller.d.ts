import { FastifyReply } from 'fastify';
import { AuthRequest } from '../types.js';
export declare function meHandler(request: AuthRequest, reply: FastifyReply): Promise<{
    user: {
        id: string;
        email: string;
        role: import("../../../prisma-client.js").$Enums.Role;
        name: string | null;
        createdAt: Date;
    };
} | undefined>;
//# sourceMappingURL=me.controller.d.ts.map