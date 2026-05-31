import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { VideoPlayer } from '@/components/video-player'
import { getEpisodeDetail } from '@/lib/api'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { notFound } from 'next/navigation'

export const revalidate = 3600

interface PageProps {
  params: Promise<{ slug: string }>
}

interface ServerItem {
  title?: string
  name?: string
  serverId?: string
}

interface QualityGroup {
  title?: string
  quality?: string
  serverList?: ServerItem[]
  servers?: ServerItem[]
}

export default async function WatchAnimePage({ params }: PageProps) {
  const { slug } = await params
  
  let episodeData = null

  try {
    const response = await getEpisodeDetail(slug)
    episodeData = response?.data
  } catch (error) {
    console.error('[v0] Error fetching episode:', error)
  }

  if (!episodeData) {
    notFound()
  }

  // Parse servers from API response
  // API returns: { server: { qualities: [{ title: "720p", serverList: [{title, serverId}] }] } }
  const rawServers = episodeData.server?.qualities || episodeData.servers || episodeData.streamingUrls || []
  const servers: { name: string; serverId: string; quality: string }[] = []
  
  // Flatten quality groups into server list
  if (Array.isArray(rawServers)) {
    rawServers.forEach((quality: QualityGroup) => {
      const qualityTitle = quality.title || quality.quality || ''
      const serverList = quality.serverList || quality.servers || []
      
      serverList.forEach((server: ServerItem) => {
        if (server.serverId) {
          servers.push({
            name: server.title || server.name || 'Server',
            serverId: server.serverId,
            quality: qualityTitle,
          })
        }
      })
    })
  }

  // If default streaming URL exists and no servers parsed, add it
  if (servers.length === 0 && episodeData.defaultStreamingUrl) {
    servers.push({
      name: 'Default',
      serverId: 'default',
      quality: 'Auto',
    })
  }

  // Parse navigation
  const prevEpisode = episodeData.prevEpisode || episodeData.prev
  const nextEpisode = episodeData.nextEpisode || episodeData.next
  const animeId = episodeData.animeId || ''

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <Image
          src="/images/anime-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/90 to-background" />
      </div>

      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/anime" className="hover:text-primary">Anime</Link>
          {animeId && (
            <>
              <span>/</span>
              <Link href={`/anime/${animeId}`} className="hover:text-primary">
                Detail
              </Link>
            </>
          )}
        </div>

        {/* Title */}
        <h1 className="mb-6 text-xl font-bold md:text-2xl">{episodeData.title}</h1>

        {/* Video Player */}
        <VideoPlayer 
          servers={servers} 
          title={episodeData.title} 
          defaultUrl={episodeData.defaultStreamingUrl}
        />

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between gap-4">
          {prevEpisode?.episodeId ? (
            <Link href={`/watch/anime/${prevEpisode.episodeId}`}>
              <Button variant="outline" className="gap-2">
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Episode Sebelumnya</span>
                <span className="sm:hidden">Prev</span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {animeId && (
            <Link href={`/anime/${animeId}`}>
              <Button variant="secondary" className="gap-2">
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">Daftar Episode</span>
                <span className="sm:hidden">List</span>
              </Button>
            </Link>
          )}

          {nextEpisode?.episodeId ? (
            <Link href={`/watch/anime/${nextEpisode.episodeId}`}>
              <Button variant="outline" className="gap-2">
                <span className="hidden sm:inline">Episode Selanjutnya</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <div />
          )}
        </div>

        {/* Release Info */}
        {episodeData.releaseTime && (
          <div className="mt-8 rounded-xl bg-card/50 p-6">
            <p className="text-sm text-muted-foreground">{episodeData.releaseTime}</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
