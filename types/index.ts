export interface User {
  fid: number
  username: string
  profilePicture: string
  walletAddress: string
  subscribedTo: string[]
  isArtist?: boolean
}

export interface Artist {
  fid: number
  username: string
  profilePicture: string
  bio: string
  musicCatalog: Track[]
  walletAddress: string
}

export interface Track {
  trackId: string
  title: string
  artistId: number
  contentType: 'audio' | 'video'
  accessType: 'free' | 'premium' | 'subscription'
  price: number
  streamUrl: string
  duration?: number
  genre?: string
  releaseDate?: string
}

export interface SubscriptionTier {
  tierId: string
  artistId: number
  tierName: string
  price: number
  benefits: string[]
  accessLevel: 'basic' | 'premium' | 'vip'
}

export interface Transaction {
  txId: string
  fromFid: number
  toFid: number
  amount: number
  type: 'tip' | 'subscription' | 'purchase'
  timestamp: Date
  trackId?: string
  tierId?: string
}

export interface CurationVote {
  userFid: number
  trackId: string
  voteType: 'up' | 'down'
  timestamp: Date
}

export interface FrameContext {
  fid: number
  username: string
  profilePicture: string
  walletAddress?: string
}

