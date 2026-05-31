'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ServerItem {
  name: string
  serverId: string
  quality?: string
}

interface VideoPlayerProps {
  servers: ServerItem[]
  title: string
  defaultUrl?: string
}

export function VideoPlayer({ servers, title, defaultUrl }: VideoPlayerProps) {
  const [selectedServer, setSelectedServer] = useState<ServerItem | null>(null)
  const [streamUrl, setStreamUrl] = useState<string | null>(defaultUrl || null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Use default URL if available
  useEffect(() => {
    if (defaultUrl && !streamUrl) {
      setStreamUrl(defaultUrl)
    }
  }, [defaultUrl, streamUrl])

  const fetchStreamUrl = async (server: ServerItem) => {
    // Special case for default server
    if (server.serverId === 'default' && defaultUrl) {
      setSelectedServer(server)
      setStreamUrl(defaultUrl)
      return
    }

    setIsLoading(true)
    setError(null)
    setSelectedServer(server)
    
    try {
      const response = await fetch(`/api/stream?serverId=${encodeURIComponent(server.serverId)}`)
      const data = await response.json()
      
      if (data.url) {
        setStreamUrl(data.url)
      } else {
        setError('Gagal memuat video. Coba server lain.')
      }
    } catch {
      setError('Gagal memuat video. Coba server lain.')
    } finally {
      setIsLoading(false)
    }
  }

  // Group servers by quality
  const serversByQuality: Record<string, ServerItem[]> = {}
  servers.forEach((server) => {
    const quality = server.quality || 'Auto'
    if (!serversByQuality[quality]) {
      serversByQuality[quality] = []
    }
    serversByQuality[quality].push(server)
  })

  const qualities = Object.keys(serversByQuality)

  return (
    <div className="space-y-4">
      {/* Video Container */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center">
            <p className="text-muted-foreground">{error}</p>
            <p className="text-sm text-muted-foreground">Silakan pilih server lain di bawah</p>
          </div>
        ) : streamUrl ? (
          <iframe
            src={streamUrl}
            className="h-full w-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title={title}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground">Pilih server untuk memutar video</p>
          </div>
        )}
      </div>

      {/* Server Selection by Quality */}
      {qualities.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground">Pilih Server</h3>
          {qualities.map((quality) => (
            <div key={quality}>
              <p className="mb-2 text-xs font-medium text-muted-foreground/70">{quality}</p>
              <div className="flex flex-wrap gap-2">
                {serversByQuality[quality].map((server, index) => (
                  <button
                    key={`${server.serverId}-${index}`}
                    onClick={() => fetchStreamUrl(server)}
                    className={cn(
                      'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                      selectedServer?.serverId === server.serverId
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    )}
                  >
                    {server.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
