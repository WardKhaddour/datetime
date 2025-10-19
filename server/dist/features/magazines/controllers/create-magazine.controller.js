import { uploadsDir } from '@/utils';
import { createWriteStream } from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import { createMagazine } from '../services/create-magazine.service';
import { magazineSchema } from '../types';
export async function createMagazineHandler(req, reply) {
    try {
        const fields = {};
        let filePath;
        for await (const part of req.parts()) {
            if (part.file) {
                const file = part;
                const filename = `${Date.now()}-${file.filename}`;
                filePath = path.join(uploadsDir, filename);
                await pipeline(file.file, createWriteStream(filePath));
            }
            else {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                fields[part.fieldname] = part.value;
            }
        }
        fields.publisherId = req.user?.id;
        const parsed = magazineSchema.parse(fields);
        if (!parsed.publisherId) {
            return reply.code(403).send({ error: 'Forbidden' });
        }
        const mag = await createMagazine({
            ...parsed,
            coverImage: filePath,
        });
        reply.code(201).send(mag);
    }
    catch (err) {
        console.error(err);
        if (err instanceof Error) {
            reply.code(400).send({ error: err.message });
        }
        else {
            reply.code(500).send({ error: 'Internal server error' });
        }
    }
}
//# sourceMappingURL=create-magazine.controller.js.map