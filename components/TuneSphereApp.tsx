'use client'

import { useState, useEffect } from 'react'
import { AppShell } from './AppShell'
import { HomeView } from './views/HomeView'
import { ArtistView } from './views/ArtistView'
import { TrackView } from './views/TrackView'
import { ProfileView } from './views/ProfileView'
import { FrameContext, User, Artist, Track } from '@/types'
import { getFrameContext } from '@/lib/farcaster'

type ViewType = 'home' | 'artist' | 'track' | 'profile'

export function TuneSphereApp() {
  const [currentView, setCurrentView] = useState<ViewType>('home')
  const [frameContext, setFrameContext] = useState<FrameContext | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null)
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null)

  useEffect(() => {
    const context = getFrameContext()
    setFrameContext(context)

    if (context) {
      // Initialize user from frame context
      setCurrentUser({
        fid: context.fid,
        username: context.username,
        profilePicture: context.profilePicture,
        walletAddress: context.walletAddress || '',
        subscribedTo: [],
      })
    }
  }, [])

  const navigateToArtist = (artist: Artist) => {
    setSelectedArtist(artist)
    setCurrentView('artist')
  }

  const navigateToTrack = (track: Track) => {
    setSelectedTrack(track)
    setCurrentView('track')
  }

  const navigateToProfile = () => {
    setCurrentView('profile')
  }

  const navigateToHome = () => {
    setCurrentView('home')
    setSelectedArtist(null)
    setSelectedTrack(null)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'artist':
        return selectedArtist ? (
          <ArtistView
            artist={selectedArtist}
            onBack={navigateToHome}
            onTrackSelect={navigateToTrack}
            currentUser={currentUser}
          />
        ) : null
      case 'track':
        return selectedTrack ? (
          <TrackView
            track={selectedTrack}
            onBack={() => setCurrentView('artist')}
            currentUser={currentUser}
          />
        ) : null
      case 'profile':
        return (
          <ProfileView
            user={currentUser}
            onBack={navigateToHome}
            onArtistSelect={navigateToArtist}
          />
        )
      default:
        return (
          <HomeView
            onArtistSelect={navigateToArtist}
            onTrackSelect={navigateToTrack}
            onProfileClick={navigateToProfile}
            currentUser={currentUser}
          />
        )
    }
  }

  return (
    <AppShell
      currentView={currentView}
      onNavigate={setCurrentView}
      currentUser={currentUser}
    >
      {renderCurrentView()}
    </AppShell>
  )
}

