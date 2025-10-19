'use client'

import { Comment } from '@/lib/types'
import { use } from 'react'
import { AddComment } from './add-comment'

type Props = {
  commentsPromise: Promise<Comment[]>
  magazineId: string
}

export function Comments({ commentsPromise, magazineId }: Props) {
  const comments = use(commentsPromise)
  return (
    <ul className="mb-6 space-y-2">
      {comments?.map(c => (
        <li key={c.id} className="border p-3 rounded bg-gray-50">
          <p className="text-gray-700">{c.content}</p>
          <p className="text-sm text-gray-500">
            {c.author.name || c.author.email} -{' '}
            {new Date(c.createdAt).toLocaleString()}
          </p>
        </li>
      ))}
      <AddComment magazineId={magazineId} />
    </ul>
  )
}
