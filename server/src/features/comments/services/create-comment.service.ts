import { prisma } from '@/prisma-client'
import { CommentInput } from '../types'

export async function createComment(data: CommentInput & { authorId: string }) {
  return prisma.comment.create({
    data,
    include: {
      author: {
        select: { id: true, name: true, email: true },
      },
    },
  })
}
