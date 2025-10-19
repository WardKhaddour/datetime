export interface User {
  id: string
  email: string
  name?: string
  role: 'ADMIN' | 'PUBLISHER' | 'SUBSCRIBER'
}

export interface Magazine {
  id: string
  title: string
  slug: string
  description?: string
  coverImage?: string
}

export interface Plan {
  id: string
  name: string
  priceCents: number
  periodDays: number
  description?: string
}

export interface Subscription {
  id: string
  status: 'ACTIVE' | 'EXPIRED' | 'CANCELLED' | 'PENDING'
  startedAt: string
}

export interface Comment {
  id: string
  content: string
  author: { id: string; name: string; email: string }
  createdAt: string
}

export interface MagazineDetails {
  id: string
  title: string
  slug: string
  description?: string
  coverImage?: string
}
