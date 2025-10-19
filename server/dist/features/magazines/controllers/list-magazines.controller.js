import { listMagazines } from '../services/list-magazines.service';
export async function listMagazinesHandler(req, reply) {
    const { skip, take } = req.query || {};
    const mags = await listMagazines({
        skip: Number(skip) || 0,
        take: Number(take) || 20,
    });
    reply.send(mags);
}
//# sourceMappingURL=list-magazines.controller.js.map