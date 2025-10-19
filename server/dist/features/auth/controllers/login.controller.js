import { z } from 'zod';
import { login } from '../services/login.service';
import { loginSchema } from '../types';
export async function loginHandler(request, reply) {
    try {
        const { email, password } = loginSchema.parse(request.body);
        const result = await login(email, password);
        return reply.send({
            message: 'Login successful',
            ...result,
        });
    }
    catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return reply.code(400).send({
                error: 'Validation failed',
                details: z.treeifyError(error),
            });
        }
        if (error instanceof Error) {
            return reply.code(401).send({ error: error.message });
        }
        reply.code(500).send({ error: 'Login failed' });
    }
}
//# sourceMappingURL=login.controller.js.map