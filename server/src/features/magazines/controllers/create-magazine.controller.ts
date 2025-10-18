import { AuthRequest } from '@/features/auth/types'
import { uploadsDir } from '@/utils'
import { MultipartFile } from '@fastify/multipart'
import { FastifyReply } from 'fastify'
import { createWriteStream } from 'fs'
import path from 'path'
import { pipeline } from 'stream/promises'
import { createMagazine } from '../services/create-magazine.service'
import { magazineSchema } from '../types'

export async function createMagazineHandler(
  req: AuthRequest,
  reply: FastifyReply,
) {
  try {
    const fields: Record<string, unknown> = {}
    let filePath: string | undefined

    for await (const part of req.parts()) {
      if ((part as MultipartFile).file) {
        const file = part as MultipartFile
        const filename = `${Date.now()}-${file.filename}`
        filePath = path.join(uploadsDir, filename)
        await pipeline(file.file, createWriteStream(filePath))
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        fields[part.fieldname] = (part as any).value
      }
    }

    fields.publisherId = req.user?.id

    const parsed = magazineSchema.parse(fields)

    if (!parsed.publisherId) {
      return reply.code(403).send({ error: 'Forbidden' })
    }

    const mag = await createMagazine({
      ...parsed,
      coverImage: filePath,
    })

    reply.code(201).send(mag)
  } catch (err) {
    console.error(err)
    if (err instanceof Error) {
      reply.code(400).send({ error: err.message })
    } else {
      reply.code(500).send({ error: 'Internal server error' })
    }
  }
}
