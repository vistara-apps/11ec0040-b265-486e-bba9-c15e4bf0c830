import { NextRequest, NextResponse } from 'next/server'
import { Artist, SubscriptionTier } from '@/types'

// Mock data - in a real app, this would come from a database
const mockArtists: Artist[] = [
  {
    fid: 1,
    username: 'dj_neon',
    profilePicture: 'https://i.imgur.com/artist1.jpg',
    bio: 'Electronic music producer creating immersive soundscapes',
    musicCatalog: [],
    walletAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
  },
  {
    fid: 2,
    username: 'synth_master',
    profilePicture: 'https://i.imgur.com/artist2.jpg',
    bio: 'Synthwave pioneer blending retro and modern sounds',
    musicCatalog: [],
    walletAddress: '0x8ba1f109551bD432803012645ac136ddd64DBA72',
  },
]

const mockTiers: SubscriptionTier[] = [
  {
    tierId: '1',
    artistId: 1,
    tierName: 'Fan Club',
    price: 5,
    benefits: [
      'Exclusive tracks',
      'Behind-the-scenes content',
      'Early access to new releases',
    ],
    accessLevel: 'basic',
  },
  {
    tierId: '2',
    artistId: 1,
    tierName: 'VIP',
    price: 15,
    benefits: [
      'All Fan Club benefits',
      'Live stream access',
      'Direct messaging',
      'Merchandise discounts',
    ],
    accessLevel: 'premium',
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fid = searchParams.get('fid')
    const includeTiers = searchParams.get('includeTiers') === 'true'

    if (fid) {
      const artist = mockArtists.find(a => a.fid === parseInt(fid))
      if (!artist) {
        return NextResponse.json(
          { success: false, error: 'Artist not found' },
          { status: 404 }
        )
      }

      const response: any = {
        success: true,
        data: artist,
      }

      if (includeTiers) {
        response.data.tiers = mockTiers.filter(tier => tier.artistId === artist.fid)
      }

      return NextResponse.json(response)
    }

    // Return all artists
    return NextResponse.json({
      success: true,
      data: mockArtists,
    })
  } catch (error) {
    console.error('Error fetching artists:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch artists' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fid, username, profilePicture, bio, walletAddress } = body

    // Validate required fields
    if (!fid || !username || !walletAddress) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if artist already exists
    const existingArtist = mockArtists.find(a => a.fid === fid)
    if (existingArtist) {
      return NextResponse.json(
        { success: false, error: 'Artist already exists' },
        { status: 409 }
      )
    }

    // Create new artist
    const newArtist: Artist = {
      fid,
      username,
      profilePicture: profilePicture || `https://i.imgur.com/artist${fid}.jpg`,
      bio: bio || '',
      musicCatalog: [],
      walletAddress,
    }

    // In a real app, save to database
    mockArtists.push(newArtist)

    return NextResponse.json({
      success: true,
      data: newArtist,
    })
  } catch (error) {
    console.error('Error creating artist:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create artist' },
      { status: 500 }
    )
  }
}

