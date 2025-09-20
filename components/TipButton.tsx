'use client'

import { useState } from 'react'
import { DollarSign, Heart } from 'lucide-react'
import { User } from '@/types'
import { sendTransaction } from '@/lib/blockchain'

interface TipButtonProps {
  recipientFid: number
  trackId?: string
  currentUser: User
}

export function TipButton({ recipientFid, trackId, currentUser }: TipButtonProps) {
  const [isTipping, setIsTipping] = useState(false)
  const [tipAmount, setTipAmount] = useState('0.01')
  const [showTipModal, setShowTipModal] = useState(false)

  const handleTip = async () => {
    if (!currentUser.walletAddress) {
      alert('Please connect your wallet first')
      return
    }

    setIsTipping(true)
    try {
      // In a real app, this would use the user's wallet
      // For demo purposes, we'll simulate the transaction
      console.log(`Sending ${tipAmount} ETH to artist ${recipientFid}`)

      // Mock transaction
      await new Promise(resolve => setTimeout(resolve, 2000))

      alert(`Successfully tipped ${tipAmount} ETH!`)
      setShowTipModal(false)
    } catch (error) {
      console.error('Tip failed:', error)
      alert('Tip failed. Please try again.')
    } finally {
      setIsTipping(false)
    }
  }

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation()
          setShowTipModal(true)
        }}
        className="p-2 text-text-secondary hover:text-accent hover:bg-accent/10 rounded-full transition-colors"
        title="Tip Artist"
      >
        <Heart className="w-4 h-4" />
      </button>

      {showTipModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Tip Artist
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Amount (ETH)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={tipAmount}
                  onChange={(e) => setTipAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-bg border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="0.01"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowTipModal(false)}
                  className="flex-1 px-4 py-2 border border-surface text-text-secondary rounded-lg hover:bg-surface/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTip}
                  disabled={isTipping}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isTipping ? 'Sending...' : 'Send Tip'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

