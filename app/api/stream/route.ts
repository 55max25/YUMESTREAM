import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const serverId = request.nextUrl.searchParams.get('serverId')

  if (!serverId) {
    return NextResponse.json({ error: 'Server ID is required' }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://www.sankavollerei.com/anime/server/${encodeURIComponent(serverId)}`,
      { next: { revalidate: 3600 } }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch stream URL')
    }

    const data = await response.json()
    
    // The API returns the embed URL in data.url or data.data.url
    const streamUrl = data?.data?.url || data?.url || data?.data?.embed || data?.embed

    if (!streamUrl) {
      return NextResponse.json({ error: 'Stream URL not found' }, { status: 404 })
    }

    return NextResponse.json({ url: streamUrl })
  } catch (error) {
    console.error('[v0] Error fetching stream:', error)
    return NextResponse.json({ error: 'Failed to fetch stream' }, { status: 500 })
  }
}
