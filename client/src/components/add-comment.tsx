'use client'

import { addCommentAction } from '@/actions'
import { addComment } from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'

type Props = {
  magazineId: string
}
export const AddComment: React.FC<Props> = ({ magazineId }) => {
  const { register, handleSubmit, reset, setError } = useForm<{
    content: string
  }>()
  const { user } = useAuthStore()
  const [isPending, startTransition] = useTransition()

  async function onSubmit(data: { content: string }) {
    if (!user) return
    startTransition(async () => {
      try {
        await addComment(magazineId, data.content)
        addCommentAction()
        reset()
      } catch (err) {
        setError('content', { message: 'Failed to add comment' })
      }
    })
  }
  if (!user) {
    return <p className="text-gray-500">Login to post a comment.</p>
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-10">
      <textarea
        placeholder="Write a comment..."
        {...register('content', { required: true })}
        className="border p-2 w-full rounded mb-2"
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        {isPending ? 'Adding Comment ...' : 'Add Comment'}
      </button>
    </form>
  )
}
