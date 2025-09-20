'use client'

import { User, Artist } from '@/types'
import { formatAddress } from '@/lib/utils'

interface ProfileCardProps {
  user: User | Artist
  variant: 'artist' | 'fan'
  onClick?: () => void
}

export function ProfileCard({ user, variant, onClick }: ProfileCardProps) {
  const isArtist = variant === 'artist'
  const artist = user as Artist

  return (
    <div
      onClick={onClick}
      className="bg-surface rounded-lg p-4 cursor-pointer hover:bg-surface/80 transition-colors"
    >
      <div className="flex items-center space-x-4">
        <img
          src={user.profilePicture}
          alt={user.username}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate">
            @{user.username}
          </h3>
          <p className="text-sm text-text-secondary truncate">
            {formatAddress(user.walletAddress)}
          </p>
          {isArtist && artist.bio && (
            <p className="text-sm text-text-secondary mt-1 line-clamp-2">
              {artist.bio}
            </p>
          )}
        </div>
      </div>

      {isArtist && (
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-text-secondary">
            <span className="font-medium text-text-primary">
              {artist.musicCatalog?.length || 0}
            </span>{' '}
            tracks
          </div>
          <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors text-sm font-medium">
            Follow
          </button>
        </div>
      )}
    </div>
  )
}

