import { FrameContext } from '@/types'

export async function getUserProfile(fid: number) {
  try {
    // In a real implementation, this would call the Farcaster Hubs API
    // For now, return mock data
    return {
      fid,
      username: `user${fid}`,
      profilePicture: `https://i.imgur.com/${fid}.jpg`,
      bio: 'Music enthusiast',
    }
  } catch (error) {
    console.error('Error fetching user profile:', error)
    return null
  }
}

export async function getUserCasts(fid: number) {
  try {
    // Mock implementation - in real app would call Farcaster API
    return [
      {
        id: '1',
        text: 'Check out this amazing track!',
        timestamp: new Date(),
      },
    ]
  } catch (error) {
    console.error('Error fetching user casts:', error)
    return []
  }
}

export function getFrameContext(): FrameContext | null {
  // In a real Farcaster frame, this would be provided by the frame SDK
  // For development, return mock data
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search)
    const fid = urlParams.get('fid')

    if (fid) {
      return {
        fid: parseInt(fid),
        username: `user${fid}`,
        profilePicture: `https://i.imgur.com/${fid}.jpg`,
        walletAddress: `0x${fid}0000000000000000000000000000000000000000`,
      }
    }
  }

  return null
}

