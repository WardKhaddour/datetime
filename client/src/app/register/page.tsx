'use client'

import { api } from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import { User } from '@/lib/types'
import { registerSchema, type RegisterFormValues } from '@/lib/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

export default function RegisterPage() {
  const { setUser } = useAuthStore()
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  })

  async function onSubmit(data: RegisterFormValues) {
    try {
      const res = await api<{ user: User; token: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      })
      setUser(res.user, res.token)
      router.replace('/')
    } catch (err) {
      setError('email', {
        message: 'Registration failed or email already exists',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-sm mx-auto mt-10 bg-white p-6 rounded shadow"
    >
      <h1 className="text-xl font-semibold mb-4 text-center">Register</h1>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Name"
          {...register('name')}
          className="border p-2 w-full rounded"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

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
        {isSubmitting ? 'Registering...' : 'Register'}
      </button>
      <p className="mt-3">
        Already have an accout?{' '}
        <Link href="/login" className="text-blue-800">
          Login now
        </Link>
      </p>
    </form>
  )
}
