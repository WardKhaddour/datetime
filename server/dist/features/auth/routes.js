import { loginHandler } from './controllers/login.controller.js';
import { meHandler } from './controllers/me.controller.js';
import { registerHandler } from './controllers/register.controller.js';
import { authenticate } from './middlewares.js';
const authRoutes = async (fastify) => {
    fastify.addSchema({
        $id: 'RegisterInput',
        type: 'object',
        required: ['email', 'password'],
        properties: {
            email: {
                type: 'string',
                format: 'email',
            },
            password: {
                type: 'string',
                minLength: 8,
            },
            name: {
                type: 'string',
            },
        },
        additionalProperties: false,
    });
    fastify.addSchema({
        $id: 'LoginInput',
        type: 'object',
        required: ['email', 'password'],
        properties: {
            email: {
                type: 'string',
                format: 'email',
            },
            password: {
                type: 'string',
            },
        },
        additionalProperties: false,
    });
    fastify.addSchema({
        $id: 'UserResponse',
        type: 'object',
        required: ['id', 'email', 'role', 'createdAt'],
        properties: {
            id: { type: 'string' },
            email: { type: 'string', format: 'email' },
            name: { type: 'string' },
            role: {
                type: 'string',
                enum: ['ADMIN', 'PUBLISHER', 'SUBSCRIBER'],
            },
            createdAt: { type: 'string', format: 'date-time' },
        },
        additionalProperties: false,
    });
    fastify.addSchema({
        $id: 'AuthResponse',
        type: 'object',
        required: ['message', 'user', 'token'],
        properties: {
            message: { type: 'string' },
            user: { $ref: 'UserResponse' },
            token: { type: 'string' },
        },
        additionalProperties: false,
    });
    // Routes
    fastify.post('/register', {
        schema: {
            body: { $ref: 'RegisterInput' },
            response: {
                201: { $ref: 'AuthResponse' },
            },
        },
    }, registerHandler);
    fastify.post('/login', {
        schema: {
            body: { $ref: 'LoginInput' },
            response: {
                200: { $ref: 'AuthResponse' },
            },
        },
    }, loginHandler);
    fastify.get('/me', {
        preHandler: authenticate,
        schema: {
            response: {
                200: {
                    type: 'object',
                    properties: {
                        user: { $ref: 'UserResponse' },
                    },
                },
            },
        },
    }, meHandler);
};
export { authRoutes };
//# sourceMappingURL=routes.js.map