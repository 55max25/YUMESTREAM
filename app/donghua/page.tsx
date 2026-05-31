import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AnimeGrid } from '@/components/anime-grid'
import { getDonghuaOngoing, getDonghuaCompleted, getDonghuaLatest } from '@/lib/api'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export const revalidate = 3600

export default async function DonghuaPage() {
  let donghuaOngoing = { data: [] }
  let donghuaCompleted = { data: [] }
  let donghuaLatest = { data: [] }

  try {
    const [ongoingRes, completedRes, latestRes] = await Promise.allSettled([
      getDonghuaOngoing(1),
      getDonghuaCompleted(1),
      getDonghuaLatest(1),
    ])
    
    if (ongoingRes.status === 'fulfilled') donghuaOngoing = ongoingRes.value
    if (completedRes.status === 'fulfilled') donghuaCompleted = completedRes.value
    if (latestRes.status === 'fulfilled') donghuaLatest = latestRes.value
  } catch (error) {
    console.error('[v0] Error fetching donghua:', error)
  }

  const ongoingItems = donghuaOngoing?.data || []
  const completedItems = donghuaCompleted?.data || []
  const latestItems = donghuaLatest?.data || []

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <Image
          src="/images/anime-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold md:text-4xl">Donghua</h1>
          <p className="mt-2 text-muted-foreground">
            Koleksi anime China (Donghua) dengan subtitle Indonesia
          </p>
        </div>

        <Tabs defaultValue="ongoing" className="w-full">
          <TabsList className="mb-6 w-full justify-start">
            <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="latest">Terbaru</TabsTrigger>
          </TabsList>

          <TabsContent value="ongoing">
            {ongoingItems.length > 0 ? (
              <AnimeGrid
                title="Donghua Sedang Tayang"
                items={ongoingItems}
                type="donghua"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Tidak ada donghua ongoing saat ini
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed">
            {completedItems.length > 0 ? (
              <AnimeGrid
                title="Donghua Tamat"
                items={completedItems}
                type="donghua"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Tidak ada donghua completed
              </div>
            )}
          </TabsContent>

          <TabsContent value="latest">
            {latestItems.length > 0 ? (
              <AnimeGrid
                title="Update Terbaru"
                items={latestItems}
                type="donghua"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Tidak ada update terbaru
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
