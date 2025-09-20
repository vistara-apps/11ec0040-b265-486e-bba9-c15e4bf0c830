import { NextRequest, NextResponse } from 'next/server'
import { Track } from '@/types'

// Mock data - in a real app, this would come from a database
const mockTracks: Track[] = [
  {
    trackId: '1',
    title: 'Midnight Dreams',
    artistId: 1,
    contentType: 'audio',
    accessType: 'free',
    price: 0,
    streamUrl: 'https://example.com/track1.mp3',
    duration: 240,
    genre: 'Electronic',
    releaseDate: '2024-01-15',
  },
  {
    trackId: '2',
    title: 'Neon Nights',
    artistId: 2,
    contentType: 'audio',
    accessType: 'premium',
    price: 0.05,
    streamUrl: 'https://example.com/track2.mp3',
    duration: 198,
    genre: 'Synthwave',
    releaseDate: '2024-01-20',
  },
  {
    trackId: '3',
    title: 'Digital Horizon',
    artistId: 1,
    contentType: 'audio',
    accessType: 'subscription',
    price: 0,
    streamUrl: 'https://example.com/track3.mp3',
    duration: 320,
    genre: 'Ambient',
    releaseDate: '2024-01-25',
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const artistId = searchParams.get('artistId')
    const accessType = searchParams.get('accessType')
    const genre = searchParams.get('genre')

    let filteredTracks = mockTracks

    if (artistId) {
      filteredTracks = filteredTracks.filter(track => track.artistId === parseInt(artistId))
    }

    if (accessType) {
      filteredTracks = filteredTracks.filter(track => track.accessType === accessType)
    }

    if (genre) {
      filteredTracks = filteredTracks.filter(track =>
        track.genre?.toLowerCase().includes(genre.toLowerCase())
      )
    }

    return NextResponse.json({
      success: true,
      data: filteredTracks,
    })
  } catch (error) {
    console.error('Error fetching tracks:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tracks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, artistId, contentType, accessType, price, streamUrl, genre } = body

    // Validate required fields
    if (!title || !artistId || !contentType || !accessType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new track
    const newTrack: Track = {
      trackId: Date.now().toString(),
      title,
      artistId,
      contentType,
      accessType,
      price: price || 0,
      streamUrl,
      genre,
      releaseDate: new Date().toISOString().split('T')[0],
    }

    // In a real app, save to database
    mockTracks.push(newTrack)

    return NextResponse.json({
      success: true,
      data: newTrack,
    })
  } catch (error) {
    console.error('Error creating track:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create track' },
      { status: 500 }
    )
  }
}

