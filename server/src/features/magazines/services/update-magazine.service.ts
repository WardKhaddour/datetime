import { prisma } from '@/prisma-client'
import { UpdateMagazineInput } from '../types'

export async function updateMagazine(id: string, data: UpdateMagazineInput) {
  return prisma.magazine.update({ where: { id }, data })
}
