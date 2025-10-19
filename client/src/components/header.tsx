'use client'

import { useAuthStore } from '@/lib/store'
import Link from 'next/link'

export function Header() {
  const { user, logout } = useAuthStore()
  return (
    <header>
      <nav className="bg-white shadow-sm py-3 px-6 flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold text-blue-600">
          MagazinesApp
        </Link>
        <div className="space-x-4 flex">
          <Link href="/subscriptions" className="hover:text-blue-500">
            My Subscriptions
          </Link>
          {user ? (
            <div className="flex gap-3">
              <p className="text-blue-600">{user.name}</p>
              <button className="cursor-pointer" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
