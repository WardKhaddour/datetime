'use client'

import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import { User } from '@/lib/types'
import { loginSchema, type LoginFormValues } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

export default function LoginPage() {
  const { setUser } = useAuthStore()
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormValues) {
    try {
      const res = await api<{ user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      })
      setUser(res.user, res.token)
      router.replace('/')
    } catch (err) {
      setError('email', { message: 'Invalid credintials' })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-sm mx-auto mt-10 bg-white p-6 rounded shadow"
    >
      <h1 className="text-xl font-semibold mb-4 text-center">Login</h1>

      <div className="mb-4">
        <input
          type="email"
          placeholder="Email"
          {...register('email')}
          className="border p-2 w-full rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="mb-4">
        <input
          type="password"
          placeholder="Password"
          {...register('password')}
          className="border p-2 w-full rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white py-2 px-4 rounded w-full hover:bg-blue-700 transition"
      >
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>

      <p className="mt-3">
        Does not have an accout?{' '}
        <Link href="/register" className="text-blue-600">
          Create Account
        </Link>
      </p>
    </form>
  )
}
