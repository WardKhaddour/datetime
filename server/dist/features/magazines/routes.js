import { authenticate } from '../auth/middlewares';
import { createMagazineHandler } from './controllers/create-magazine.controller';
import { deleteMagazineHandler } from './controllers/delete-magazine.controller';
import { getMagazineHandler } from './controllers/get-magazine.contoller';
import { listMagazinesHandler } from './controllers/list-magazines.controller';
import { updateMagazineHandler } from './controllers/update-magazie.controller';
const magazineRoutes = async (fastify) => {
    fastify.addSchema({
        $id: 'MagazineResponse',
        type: 'object',
        required: ['id', 'title', 'slug', 'publisherId', 'createdAt', 'updatedAt'],
        properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            slug: { type: 'string' },
            description: { type: 'string' },
            coverImage: { type: 'string' },
            publisherId: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
        },
        additionalProperties: false,
    });
    fastify.post('', {
        preHandler: authenticate,
        schema: {
            response: {
                201: { $ref: 'MagazineResponse' },
            },
        },
    }, createMagazineHandler);
    fastify.put('/:id', {
        preHandler: authenticate,
        schema: {
            params: {
                type: 'object',
                required: ['id'],
                properties: { id: { type: 'string' } },
            },
            response: {
                200: { $ref: 'MagazineResponse' },
            },
        },
    }, updateMagazineHandler);
    fastify.delete('/:id', {
        preHandler: authenticate,
        schema: {
            params: {
                type: 'object',
                required: ['id'],
                properties: { id: { type: 'string' } },
            },
            response: {
                200: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                        deletedId: { type: 'string' },
                    },
                },
            },
        },
    }, deleteMagazineHandler);
    fastify.get('/:slug', {
        schema: {
            params: {
                type: 'object',
                required: ['slug'],
                properties: { slug: { type: 'string' } },
            },
            response: {
                200: { $ref: 'MagazineResponse' },
            },
        },
    }, getMagazineHandler);
    fastify.get('', {
        schema: {
            response: {
                200: {
                    type: 'array',
                    items: { $ref: 'MagazineResponse' },
                },
            },
        },
    }, listMagazinesHandler);
};
export { magazineRoutes };
//# sourceMappingURL=routes.js.map