import { updateMagazine } from '../services/update-magazine.service';
import { updateMagazineSchema } from '../types';
export async function updateMagazineHandler(req, reply) {
    try {
        const id = req.params.id;
        console.log(req.body);
        const data = updateMagazineSchema.parse(req.body);
        const updated = await updateMagazine(id, data);
        reply.send(updated);
    }
    catch (err) {
        if (err instanceof Error) {
            reply.code(400).send({ error: err.message });
        }
        else {
            reply.code(500).send({ error: 'Internal server error' });
        }
    }
}
//# sourceMappingURL=update-magazie.controller.js.map