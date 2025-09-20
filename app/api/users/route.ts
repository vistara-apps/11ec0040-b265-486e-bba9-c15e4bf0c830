import { NextRequest, NextResponse } from 'next/server'
import { User } from '@/types'

// Mock data - in a real app, this would come from a database
const mockUsers: User[] = [
  {
    fid: 1001,
    username: 'musicfan123',
    profilePicture: 'https://i.imgur.com/user1.jpg',
    walletAddress: '0x1234567890123456789012345678901234567890',
    subscribedTo: [1],
  },
  {
    fid: 1002,
    username: 'audiophile',
    profilePicture: 'https://i.imgur.com/user2.jpg',
    walletAddress: '0x0987654321098765432109876543210987654321',
    subscribedTo: [1, 2],
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fid = searchParams.get('fid')

    if (fid) {
      const user = mockUsers.find(u => u.fid === parseInt(fid))
      if (!user) {
        return NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        data: user,
      })
    }

    // Return all users (with pagination in a real app)
    return NextResponse.json({
      success: true,
      data: mockUsers,
    })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fid, username, profilePicture, walletAddress } = body

    // Validate required fields
    if (!fid || !username || !walletAddress) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.fid === fid)
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists' },
        { status: 409 }
      )
    }

    // Create new user
    const newUser: User = {
      fid,
      username,
      profilePicture: profilePicture || `https://i.imgur.com/user${fid}.jpg`,
      walletAddress,
      subscribedTo: [],
    }

    // In a real app, save to database
    mockUsers.push(newUser)

    return NextResponse.json({
      success: true,
      data: newUser,
    })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { fid, subscribedTo } = body

    if (!fid) {
      return NextResponse.json(
        { success: false, error: 'User FID required' },
        { status: 400 }
      )
    }

    const userIndex = mockUsers.findIndex(u => u.fid === fid)
    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    // Update user subscriptions
    if (subscribedTo !== undefined) {
      mockUsers[userIndex].subscribedTo = subscribedTo
    }

    return NextResponse.json({
      success: true,
      data: mockUsers[userIndex],
    })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    )
  }
}

