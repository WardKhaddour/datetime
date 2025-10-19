import { z } from 'zod';
import { register } from '../services/register.service.js';
import { registerSchema } from '../types';
export async function registerHandler(request, reply) {
    try {
        const { email, password, name } = registerSchema.parse(request.body);
        const { user, token } = await register(email, password, name);
        return reply.code(201).send({
            message: 'User registered successfully',
            user,
            token,
        });
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return reply.code(400).send({
                error: 'Validation failed',
                details: z.treeifyError(error),
            });
        }
        if (error instanceof Error) {
            return reply.code(409).send({ error: error.message });
        }
        reply.code(500).send({ error: 'Registration failed' });
    }
}
//# sourceMappingURL=register.controller.js.map