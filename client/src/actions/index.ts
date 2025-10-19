'use server'

import { revalidatePath } from 'next/cache'

export async function addCommentAction() {
  revalidatePath('/magazine/[slug]')
}
