import { Magazine } from '@/components/magazine'
import { getMagazines } from '@/lib/api'

export default async function HomePage() {
  const magazines = await getMagazines()

  return (
    <article className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to MagazinesApp</h1>
      <p className="text-gray-600">
        Read, subscribe, and enjoy your favorite magazines.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {magazines.map(m => (
          <Magazine key={m.id} magazine={m} />
        ))}
      </section>
    </article>
  )
}
