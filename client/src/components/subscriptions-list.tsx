'use client'

import { useSubscribitons } from '@/hooks/use-subscriptions'

export default function SubscriptionsList() {
  const { subs, subscribe, unsubscribe, isLoading } = useSubscribitons()
  const hasActiveSubs = subs?.some(sub => sub.status === 'ACTIVE')

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {!subs || subs.length === 0 || !hasActiveSubs ? (
        <div className="text-center py-8 flex flex-col gap-3 items-center">
          <p className="text-gray-500">No active subscriptions found</p>

          {!hasActiveSubs && (
            <button
              onClick={subscribe}
              className="rounded px-4 py-2 bg-blue-600 text-center cursor-pointer text-white"
            >
              Subscribe now
            </button>
          )}
        </div>
      ) : null}
      {subs.map(subscription => (
        <div
          key={subscription.id}
          className="bg-white rounded-lg shadow-md p-4 border border-gray-200"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-800 truncate">
              {subscription.id}
            </h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                subscription.status === 'ACTIVE'
                  ? 'bg-green-100 text-green-800'
                  : subscription.status === 'EXPIRED'
                    ? 'bg-red-100 text-red-800'
                    : subscription.status === 'CANCELLED'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-blue-100 text-blue-800'
              }`}
            >
              {subscription.status}
            </span>
          </div>
          <p className="text-sm text-gray-600">
            Started: {new Date(subscription.startedAt).toLocaleDateString()}
          </p>

          {subscription.status !== 'CANCELLED' && (
            <button
              onClick={() => unsubscribe(subscription.id)}
              className="rounded px-4 py-2 bg-red-300 text-center cursor-pointer mt-4 text-white"
            >
              Unsunsubscribe
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
