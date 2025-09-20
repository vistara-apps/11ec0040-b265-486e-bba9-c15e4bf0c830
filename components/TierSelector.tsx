'use client'

import { useState } from 'react'
import { Check, Crown, Star, Zap } from 'lucide-react'
import { SubscriptionTier, User } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface TierSelectorProps {
  tiers: SubscriptionTier[]
  artistId: number
  currentUser: User | null
  onSubscribe: (tierId: string) => void
}

export function TierSelector({ tiers, artistId, currentUser, onSubscribe }: TierSelectorProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [isSubscribing, setIsSubscribing] = useState(false)

  const getTierIcon = (accessLevel: string) => {
    switch (accessLevel) {
      case 'vip':
        return <Crown className="w-5 h-5" />
      case 'premium':
        return <Star className="w-5 h-5" />
      default:
        return <Zap className="w-5 h-5" />
    }
  }

  const getTierColor = (accessLevel: string) => {
    switch (accessLevel) {
      case 'vip':
        return 'border-accent text-accent'
      case 'premium':
        return 'border-primary text-primary'
      default:
        return 'border-text-secondary text-text-secondary'
    }
  }

  const handleSubscribe = async () => {
    if (!selectedTier || !currentUser) return

    setIsSubscribing(true)
    try {
      await onSubscribe(selectedTier)
      alert('Successfully subscribed!')
    } catch (error) {
      console.error('Subscription failed:', error)
      alert('Subscription failed. Please try again.')
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-text-primary">
        Choose Your Subscription Tier
      </h3>

      <div className="grid gap-4">
        {tiers.map((tier) => (
          <div
            key={tier.tierId}
            onClick={() => setSelectedTier(tier.tierId)}
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
              selectedTier === tier.tierId
                ? `${getTierColor(tier.accessLevel)} bg-surface`
                : 'border-surface hover:border-surface/50 bg-bg'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${getTierColor(tier.accessLevel)}`}>
                  {getTierIcon(tier.accessLevel)}
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary">
                    {tier.tierName}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {formatCurrency(tier.price)} / month
                  </p>
                </div>
              </div>
              {selectedTier === tier.tierId && (
                <Check className="w-5 h-5 text-accent" />
              )}
            </div>

            <ul className="space-y-1">
              {tier.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {selectedTier && (
        <button
          onClick={handleSubscribe}
          disabled={isSubscribing}
          className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {isSubscribing ? 'Subscribing...' : 'Subscribe Now'}
        </button>
      )}
    </div>
  )
}

