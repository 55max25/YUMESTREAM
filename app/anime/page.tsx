import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AnimeGrid } from '@/components/anime-grid'
import { getOngoingAnime, getCompleteAnime } from '@/lib/api'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export const revalidate = 3600

export default async function AnimePage() {
  let ongoingAnime = { data: [] }
  let completedAnime = { data: [] }

  try {
    const [ongoingRes, completedRes] = await Promise.allSettled([
      getOngoingAnime(1),
      getCompleteAnime(1),
    ])
    
    if (ongoingRes.status === 'fulfilled') ongoingAnime = ongoingRes.value
    if (completedRes.status === 'fulfilled') completedAnime = completedRes.value
  } catch (error) {
    console.error('[v0] Error fetching anime:', error)
  }

  const ongoingItems = ongoingAnime?.data || []
  const completedItems = completedAnime?.data || []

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
          <h1 className="text-3xl font-bold md:text-4xl">Anime</h1>
          <p className="mt-2 text-muted-foreground">
            Koleksi anime Jepang dengan subtitle Indonesia
          </p>
        </div>

        <Tabs defaultValue="ongoing" className="w-full">
          <TabsList className="mb-6 w-full justify-start">
            <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="ongoing">
            {ongoingItems.length > 0 ? (
              <AnimeGrid
                title="Anime Sedang Tayang"
                items={ongoingItems}
                type="anime"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Tidak ada anime ongoing saat ini
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed">
            {completedItems.length > 0 ? (
              <AnimeGrid
                title="Anime Tamat"
                items={completedItems}
                type="anime"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Tidak ada anime completed
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
