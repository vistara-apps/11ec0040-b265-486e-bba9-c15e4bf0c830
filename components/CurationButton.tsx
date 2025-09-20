'use client'

import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'

interface CurationButtonProps {
  trackId: string
  userFid: number
  initialVotes: { up: number; down: number }
}

export function CurationButton({ trackId, userFid, initialVotes }: CurationButtonProps) {
  const [votes, setVotes] = useState(initialVotes)
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null)

  const handleVote = async (voteType: 'up' | 'down') => {
    if (!userFid) return

    try {
      // In a real app, this would send the vote to the backend
      console.log(`User ${userFid} voted ${voteType} on track ${trackId}`)

      // Update local state
      if (userVote === voteType) {
        // Remove vote
        setVotes(prev => ({
          ...prev,
          [voteType]: prev[voteType] - 1
        }))
        setUserVote(null)
      } else {
        // Add or change vote
        if (userVote) {
          // Remove previous vote
          setVotes(prev => ({
            ...prev,
            [userVote]: prev[userVote] - 1
          }))
        }
        // Add new vote
        setVotes(prev => ({
          ...prev,
          [voteType]: prev[voteType] + 1
        }))
        setUserVote(voteType)
      }
    } catch (error) {
      console.error('Vote failed:', error)
    }
  }

  return (
    <div className="flex flex-col items-center space-y-1">
      <button
        onClick={() => handleVote('up')}
        className={`p-1 rounded transition-colors ${
          userVote === 'up'
            ? 'text-accent bg-accent/10'
            : 'text-text-secondary hover:text-accent hover:bg-accent/10'
        }`}
      >
        <ChevronUp className="w-4 h-4" />
      </button>

      <span className="text-xs font-medium text-text-secondary min-w-[20px] text-center">
        {votes.up - votes.down}
      </span>

      <button
        onClick={() => handleVote('down')}
        className={`p-1 rounded transition-colors ${
          userVote === 'down'
            ? 'text-accent bg-accent/10'
            : 'text-text-secondary hover:text-accent hover:bg-accent/10'
        }`}
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  )
}

