import { getToken } from './local-storage'
import { Comment, Magazine, MagazineDetails, Subscription, User } from './types'

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    credentials: 'include',
  })

  if (!res.ok) throw new Error(`API Error: ${res.status}`)
  return res.json()
}

export async function getMe() {
  try {
    const token = getToken()
    if (!token) return { user: null, token: null }

    const { user } = await api<{ user: User }>('/auth/me', {
      method: 'GET',
      headers: {
        authorization: `Bearer ${token}`,
      },
    })
    return { user, token }
  } catch {
    return { user: null, token: null }
  }
}

export async function subscribe() {
  const token = getToken()
  if (!token) return
  return api<Subscription>('/subscriptions', {
    method: 'POST',
    body: JSON.stringify({}),
    headers: {
      authorization: `Bearer ${token}`,
    },
  })
}

export async function deleteSubscribtion(subId: string) {
  const token = getToken()
  if (!token) return
  return api<Subscription>(`/subscriptions/${subId}`, {
    method: 'DELETE',
    body: JSON.stringify({}),
    headers: {
      authorization: `Bearer ${token}`,
    },
  })
}

export async function getSubscriptions() {
  const token = getToken()
  if (!token) return []

  return api<Subscription[]>('/subscriptions', {
    method: 'GET',
    headers: {
      authorization: `Bearer ${token}`,
    },
  })
}

export async function getMagazines() {
  return api<Magazine[]>(`/magazines`)
}
export async function getMagazine(slug: string) {
  return api<MagazineDetails>(`/magazines/${slug}`)
}

export async function getComments(magazineId: string) {
  return api<Comment[]>(`/magazines/${magazineId}/comments`)
}

export async function addComment(magazineId: string, content: string) {
  const token = getToken()
  if (!token) return
  return api<Comment>(`/magazines/${magazineId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
    headers: {
      authorization: `Bearer ${token}`,
    },
  })
}
