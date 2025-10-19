import { type Magazine as MagazineModel } from '@/lib/types'
import Link from 'next/link'

export function Magazine({ magazine }: { magazine: MagazineModel }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition">
      {magazine.coverImage && (
        <img
          src={magazine.coverImage}
          alt={magazine.title}
          className="rounded-md w-full h-40 object-cover mb-3"
        />
      )}
      <h2 className="text-lg font-semibold mb-2">{magazine.title}</h2>
      <p className="text-gray-600 text-sm mb-3">{magazine.description}</p>
      <Link
        href={`/magazines/${magazine.slug}`}
        className="text-blue-600 hover:underline"
      >
        Read more
      </Link>
    </div>
  )
}
