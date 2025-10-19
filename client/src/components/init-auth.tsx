'use client'

import { getMe } from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import { useEffect } from 'react'

export function InitAuth() {
  const { logout, setUser } = useAuthStore()

  useEffect(() => {
    const init = async () => {
      const { user, token } = await getMe()
      if (user && token) {
        setUser(user, token)
      } else {
        logout()
      }
    }

    init()
  }, [setUser, logout])

  return null
}
