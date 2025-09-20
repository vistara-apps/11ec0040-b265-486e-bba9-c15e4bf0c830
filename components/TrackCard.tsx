'use client'

import { Play, Pause, Heart, DollarSign } from 'lucide-react'
import { useState } from 'react'
import { Track, User } from '@/types'
import { formatDuration, formatCurrency } from '@/lib/utils'
import { TipButton } from './TipButton'

interface TrackCardProps {
  track: Track
  onClick: () => void
  currentUser: User | null
}

export function TrackCard({ track, onClick, currentUser }: TrackCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsPlaying(!isPlaying)
    // In a real app, this would control audio playback
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    // In a real app, this would save to user's liked tracks
  }

  return (
    <div
      onClick={onClick}
      className="bg-surface rounded-lg p-4 cursor-pointer hover:bg-surface/80 transition-colors group"
    >
      <div className="flex items-center space-x-4">
        {/* Play Button */}
        <button
          onClick={handlePlayPause}
          className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white hover:bg-accent/80 transition-colors flex-shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 ml-1" />
          )}
        </button>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate group-hover:text-accent transition-colors">
            {track.title}
          </h3>
          <p className="text-sm text-text-secondary truncate">
            Artist #{track.artistId}
          </p>
          {track.duration && (
            <p className="text-xs text-text-secondary">
              {formatDuration(track.duration)}
            </p>
          )}
        </div>

        {/* Price/Access Info */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          {track.accessType === 'premium' && (
            <div className="flex items-center space-x-1 text-accent">
              <DollarSign className="w-4 h-4" />
              <span className="text-sm font-medium">
                {formatCurrency(track.price)}
              </span>
            </div>
          )}
          {track.accessType === 'subscription' && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              Premium
            </span>
          )}
          {track.accessType === 'free' && (
            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
              Free
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          <button
            onClick={handleLike}
            className={`p-2 rounded-full transition-colors ${
              isLiked
                ? 'text-accent bg-accent/10'
                : 'text-text-secondary hover:text-accent hover:bg-accent/10'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          {currentUser && (
            <TipButton
              recipientFid={track.artistId}
              trackId={track.trackId}
              currentUser={currentUser}
            />
          )}
        </div>
      </div>

      {/* Genre and Release Info */}
      <div className="mt-3 flex items-center justify-between text-xs text-text-secondary">
        {track.genre && <span>{track.genre}</span>}
        {track.releaseDate && (
          <span>{new Date(track.releaseDate).toLocaleDateString()}</span>
        )}
      </div>
    </div>
  )
}

