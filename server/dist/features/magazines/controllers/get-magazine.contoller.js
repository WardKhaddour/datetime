import { findMagazineBySlug } from '../services/get-magazine.service';
export async function getMagazineHandler(req, reply) {
    const slug = req.params.slug;
    const mag = await findMagazineBySlug(slug);
    if (!mag)
        return reply.code(404).send({ error: 'Magazine not found' });
    reply.send(mag);
}
//# sourceMappingURL=get-magazine.contoller.js.map