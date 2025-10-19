'use client'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}
export default function Error({ error, reset }: Props) {
  return (
    <main className="container w-full flex flex-col items-center text-center">
      <h1 className="text-3xl font-semibold">Internal server error</h1>
      <p>Something went wrong</p>
      <p>{error.message}</p>

      <button onClick={reset}>Try Again</button>
    </main>
  )
}
