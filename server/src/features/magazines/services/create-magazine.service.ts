import { prisma } from '@/prisma-client'
import { MagazineInput } from '../types'

export async function createMagazine(magazine: MagazineInput) {
  return prisma.magazine.create({
    data: magazine,
  })
}
