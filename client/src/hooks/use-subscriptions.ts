import {
  subscribe as addSubscribe,
  deleteSubscribtion,
  getSubscriptions,
} from '@/lib/api'
import { Subscription } from '@/lib/types'
import {
  useCallback,
  useEffect,
  useOptimistic,
  useState,
  useTransition,
} from 'react'

export const useSubscribitons = () => {
  const [subs, setSubs] = useState<Subscription[]>([])
  const [, startTransition] = useTransition()
  const [optimisticSubs, setOptimisticSubs] = useOptimistic(subs)
  const [isLoading, setIsLoading] = useState(false)

  const fetchSubs = useCallback(async () => {
    const subs = await getSubscriptions()
    setSubs(subs)
  }, [])

  const subscribe = useCallback(async () => {
    await addSubscribe()
    await fetchSubs()
  }, [])

  const unsubscribe = useCallback(async (id: string) => {
    const newSups = subs.map(sub => ({
      ...sub,
      status: sub.id === id ? 'CANCELLED' : sub.status,
    }))
    startTransition(() => setOptimisticSubs(newSups))
    await deleteSubscribtion(id)
    await fetchSubs()
  }, [])

  useEffect(() => {
    setIsLoading(true)
    fetchSubs().then(() => {
      setIsLoading(false)
    })

    return () => setIsLoading(false)
  }, [])

  return {
    subs: optimisticSubs,
    unsubscribe,
    subscribe,
    isLoading,
  }
}
