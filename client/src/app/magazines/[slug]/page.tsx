import { Comments } from '@/components/comments'
import { getComments, getMagazine } from '@/lib/api'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

export default async function MagazinePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const magazine = await getMagazine(slug)
  const comments = getComments(magazine.id)
  if (!magazine) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">{magazine.title}</h1>
      {magazine.coverImage && (
        <img
          src={magazine.coverImage}
          alt={magazine.title}
          className="w-full h-64 object-cover mb-4 rounded"
        />
      )}
      {magazine.description && <p className="mb-6">{magazine.description}</p>}

      <h2 className="text-xl font-semibold mb-3">Comments</h2>
      <Suspense fallback={null}>
        <Comments commentsPromise={comments} magazineId={magazine.id} />
      </Suspense>
    </div>
  )
}
