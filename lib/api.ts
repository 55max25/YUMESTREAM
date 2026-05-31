const BASE_URL = 'https://www.sankavollerei.com/anime'

// Helper to normalize anime data from different API responses
function normalizeAnimeList(data: Record<string, unknown>, source: string): AnimeItem[] {
  const list = data?.animeList || data?.data?.animeList || data?.data || data?.anime || 
               data?.animes || data?.popular || data?.latest || data?.ongoing || 
               data?.completed || data?.list || data?.results || []
  
  if (!Array.isArray(list)) return []
  
  return list.map((item: Record<string, unknown>) => ({
    title: String(item.title || item.name || ''),
    slug: String(item.animeId || item.slug || item.id || ''),
    poster: String(item.poster || item.thumbnail || item.image || item.cover || ''),
    episode: item.episodes ? `Ep ${item.episodes}` : item.episode ? String(item.episode) : 
             item.latestEpisode ? `Ep ${item.latestEpisode}` : undefined,
    rating: item.rating ? String(item.rating) : item.score ? String(item.score) : undefined,
    status: item.status ? String(item.status) : undefined,
    source: source,
  }))
}

// Helper to normalize donghua data
function normalizeDonghuaList(data: Record<string, unknown>, source: string): DonghuaItem[] {
  const list = data?.ongoing_donghua || data?.completed_donghua || data?.latest_donghua || 
               data?.data || data?.donghuaList || data?.donghua || data?.list ||
               data?.popular || data?.latest || data?.results || []
  
  if (!Array.isArray(list)) return []
  
  return list.map((item: Record<string, unknown>) => ({
    title: String(item.title || item.name || ''),
    slug: String(item.slug || item.id || '').replace(/\/$/, ''),
    poster: String(item.poster || item.thumbnail || item.image || item.cover || ''),
    episode: item.episode ? String(item.episode) : item.episodes ? `Ep ${item.episodes}` : 
             item.latestEpisode ? `Ep ${item.latestEpisode}` : undefined,
    rating: item.rating ? String(item.rating) : item.score ? String(item.score) : undefined,
    status: item.status ? String(item.status) : undefined,
    source: source,
  }))
}

// Safe fetch with timeout and error handling
async function safeFetch(url: string, revalidate = 3600): Promise<Record<string, unknown> | null> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)
    
    const res = await fetch(url, { 
      next: { revalidate },
      signal: controller.signal 
    })
    clearTimeout(timeoutId)
    
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

// ===========================================
// ANIME SOURCES - ONGOING
// Semua sumber anime KHUSUS anime (bukan donghua)
// ===========================================

// 1. Otakudesu - Ongoing Anime
async function getOtakudesuOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/ongoing-anime?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'otakudesu') : []
}

// 2. Samehadaku - Ongoing Anime
async function getSamehadakuOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/samehadaku/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'samehadaku') : []
}

// 3. Animasu - Ongoing Anime
async function getAnimasuOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/animasu/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'animasu') : []
}

// 4. Oploverz - Ongoing Anime
async function getOploverzOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/oploverz/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'oploverz') : []
}

// 5. Alqanime - Ongoing Anime
async function getAlqanimeOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/alqanime/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'alqanime') : []
}

// 6. Winbu - Ongoing Anime
async function getWinbuOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/winbu/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'winbu') : []
}

// 7. Kuramanime - Ongoing Anime
async function getKuramanimeOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/kura/quick/ongoing?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'kuramanime') : []
}

// 8. AnimeSail - Terbaru (Anime Only)
async function getAnimeSailOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/animesail/terbaru?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'animesail') : []
}

// 9. Stream - Latest Anime
async function getStreamLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/stream/latest/${page}`)
  return json ? normalizeAnimeList(json.data || json, 'stream') : []
}

// 10. Animekuindo - Latest Anime
async function getAnimekuindoLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/animekuindo/latest?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'animekuindo') : []
}

// 11. Nimegami - Home/Latest Anime
async function getNimegamiLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/nimegami/home?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'nimegami') : []
}

// 12. Anoboy - Home Anime
async function getAnoboyHome(page = 1) {
  const json = await safeFetch(`${BASE_URL}/anoboy/home?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'anoboy') : []
}

// 13. Kusonime - Latest Anime
async function getKusonimeLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/kusonime/latest?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'kusonime') : []
}

// ===========================================
// ANIME SOURCES - COMPLETED
// ===========================================

// 1. Otakudesu - Completed
async function getOtakudesuCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/complete-anime?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'otakudesu') : []
}

// 2. Samehadaku - Completed
async function getSamehadakuCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/samehadaku/completed?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'samehadaku') : []
}

// 3. Animasu - Completed
async function getAnimasuCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/animasu/completed?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'animasu') : []
}

// 4. Oploverz - Completed
async function getOploverzCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/oploverz/completed?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'oploverz') : []
}

// 5. Alqanime - Completed
async function getAlqanimeCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/alqanime/completed?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'alqanime') : []
}

// 6. Winbu - Completed
async function getWinbuCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/winbu/completed?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'winbu') : []
}

// 7. Kuramanime - Finished
async function getKuramanimeFinished(page = 1) {
  const json = await safeFetch(`${BASE_URL}/kura/quick/finished?page=${page}`)
  return json ? normalizeAnimeList(json.data || json, 'kuramanime') : []
}

// ===========================================
// DONGHUA SOURCES - ONGOING
// Semua sumber KHUSUS Donghua
// ===========================================

// 1. Donghua API - Ongoing
async function getDonghuaApiOngoing(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghua/ongoing/${page}`)
  return json ? normalizeDonghuaList(json, 'donghua') : []
}

// 2. Donghub - Latest
async function getDonghubLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghub/latest?page=${page}`)
  return json ? normalizeDonghuaList(json.data || json, 'donghub') : []
}

// 3. Kuramanime - Donghua
async function getKuramanimeDonghua(page = 1) {
  const json = await safeFetch(`${BASE_URL}/kura/quick/donghua?page=${page}`)
  return json ? normalizeDonghuaList(json.data || json, 'kuramanime') : []
}

// 4. AnimeSail - Donghua
async function getAnimeSailDonghua(page = 1) {
  const json = await safeFetch(`${BASE_URL}/animesail/donghua?page=${page}`)
  return json ? normalizeDonghuaList(json.data || json, 'animesail') : []
}

// ===========================================
// DONGHUA SOURCES - COMPLETED
// ===========================================

// 1. Donghua API - Completed
async function getDonghuaApiCompleted(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghua/completed/${page}`)
  return json ? normalizeDonghuaList(json, 'donghua') : []
}

// 2. Donghub - Popular
async function getDonghubPopular(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghub/popular?page=${page}`)
  return json ? normalizeDonghuaList(json.data || json, 'donghub') : []
}

// ===========================================
// COMBINED FETCH FUNCTIONS
// ===========================================

// Get ongoing anime from ALL sources
export async function getOngoingAnime(page = 1) {
  const results = await Promise.allSettled([
    getOtakudesuOngoing(page),
    getSamehadakuOngoing(page),
    getAnimasuOngoing(page),
    getOploverzOngoing(page),
    getAlqanimeOngoing(page),
    getWinbuOngoing(page),
    getKuramanimeOngoing(page),
    getAnimeSailOngoing(page),
    getStreamLatest(page),
    getAnimekuindoLatest(page),
    getNimegamiLatest(page),
    getAnoboyHome(page),
    getKusonimeLatest(page),
  ])
  
  const allAnime: AnimeItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const anime of result.value) {
        const normalizedTitle = anime.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && anime.title && anime.poster) {
          seenTitles.add(normalizedTitle)
          allAnime.push(anime)
        }
      }
    }
  }
  
  return { data: allAnime }
}

// Get completed anime from ALL sources
export async function getCompleteAnime(page = 1) {
  const results = await Promise.allSettled([
    getOtakudesuCompleted(page),
    getSamehadakuCompleted(page),
    getAnimasuCompleted(page),
    getOploverzCompleted(page),
    getAlqanimeCompleted(page),
    getWinbuCompleted(page),
    getKuramanimeFinished(page),
  ])
  
  const allAnime: AnimeItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const anime of result.value) {
        const normalizedTitle = anime.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && anime.title && anime.poster) {
          seenTitles.add(normalizedTitle)
          allAnime.push(anime)
        }
      }
    }
  }
  
  return { data: allAnime }
}

// Get ongoing donghua from ALL sources
export async function getDonghuaOngoing(page = 1) {
  const results = await Promise.allSettled([
    getDonghuaApiOngoing(page),
    getDonghubLatest(page),
    getKuramanimeDonghua(page),
    getAnimeSailDonghua(page),
  ])
  
  const allDonghua: DonghuaItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const donghua of result.value) {
        const normalizedTitle = donghua.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && donghua.title && donghua.poster) {
          seenTitles.add(normalizedTitle)
          allDonghua.push(donghua)
        }
      }
    }
  }
  
  return { data: allDonghua }
}

// Get completed donghua from ALL sources
export async function getDonghuaCompleted(page = 1) {
  const results = await Promise.allSettled([
    getDonghuaApiCompleted(page),
    getDonghubPopular(page),
  ])
  
  const allDonghua: DonghuaItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const donghua of result.value) {
        const normalizedTitle = donghua.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && donghua.title && donghua.poster) {
          seenTitles.add(normalizedTitle)
          allDonghua.push(donghua)
        }
      }
    }
  }
  
  return { data: allDonghua }
}

// Get latest donghua
export async function getDonghuaLatest(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghua/latest/${page}`)
  return { data: json ? normalizeDonghuaList(json, 'donghua') : [] }
}

// ===========================================
// ANIME DETAIL & EPISODE FUNCTIONS
// Mendukung SEMUA sumber API untuk nonton
// ===========================================

// Get anime detail - coba dari semua sumber
export async function getAnimeDetail(slug: string, source?: string) {
  // Urutan prioritas berdasarkan source jika ada
  const sourceOrder = source ? [source] : [
    'otakudesu', 'samehadaku', 'animasu', 'oploverz', 
    'alqanime', 'winbu', 'kuramanime', 'animesail',
    'stream', 'animekuindo', 'nimegami', 'anoboy', 'kusonime'
  ]
  
  const sourceEndpoints: Record<string, string> = {
    otakudesu: `${BASE_URL}/anime/${slug}`,
    samehadaku: `${BASE_URL}/samehadaku/anime/${slug}`,
    animasu: `${BASE_URL}/animasu/detail/${slug}`,
    oploverz: `${BASE_URL}/oploverz/anime/${slug}`,
    alqanime: `${BASE_URL}/alqanime/detail/${slug}`,
    winbu: `${BASE_URL}/winbu/anime/${slug}`,
    kuramanime: `${BASE_URL}/kura/anime/${slug}`,
    animesail: `${BASE_URL}/animesail/detail/${slug}`,
    stream: `${BASE_URL}/stream/anime/${slug}`,
    animekuindo: `${BASE_URL}/animekuindo/detail/${slug}`,
    nimegami: `${BASE_URL}/nimegami/detail/${slug}`,
    anoboy: `${BASE_URL}/anoboy/anime/${slug}`,
    kusonime: `${BASE_URL}/kusonime/detail/${slug}`,
  }
  
  for (const src of sourceOrder) {
    const endpoint = sourceEndpoints[src]
    if (!endpoint) continue
    
    const json = await safeFetch(endpoint)
    if (json && (json.title || json.data?.title)) {
      return { ...json, source: src }
    }
  }
  
  throw new Error('Failed to fetch anime detail')
}

// Get episode detail untuk streaming - coba dari semua sumber
export async function getEpisodeDetail(slug: string, source?: string) {
  const sourceEndpoints: Record<string, string> = {
    otakudesu: `${BASE_URL}/episode/${slug}`,
    samehadaku: `${BASE_URL}/samehadaku/episode/${slug}`,
    animasu: `${BASE_URL}/animasu/episode/${slug}`,
    oploverz: `${BASE_URL}/oploverz/episode/${slug}`,
    alqanime: `${BASE_URL}/alqanime/episode/${slug}`,
    winbu: `${BASE_URL}/winbu/episode/${slug}`,
    animesail: `${BASE_URL}/animesail/episode/${slug}`,
    stream: `${BASE_URL}/stream/episode/${slug}`,
    animekuindo: `${BASE_URL}/animekuindo/episode/${slug}`,
    anoboy: `${BASE_URL}/anoboy/episode/${slug}`,
  }
  
  // Jika source spesifik diberikan, coba itu dulu
  if (source && sourceEndpoints[source]) {
    const json = await safeFetch(sourceEndpoints[source])
    if (json) return { ...json, source }
  }
  
  // Coba semua sumber
  for (const [src, endpoint] of Object.entries(sourceEndpoints)) {
    const json = await safeFetch(endpoint)
    if (json && (json.data || json.title || json.streaming || json.server)) {
      return { ...json, source: src }
    }
  }
  
  throw new Error('Failed to fetch episode detail')
}

// Get stream server URL
export async function getStreamServer(serverId: string, source?: string) {
  const sourceEndpoints: Record<string, string> = {
    otakudesu: `${BASE_URL}/server/${serverId}`,
    samehadaku: `${BASE_URL}/samehadaku/server/${serverId}`,
    winbu: `${BASE_URL}/winbu/server?${serverId}`,
  }
  
  if (source && sourceEndpoints[source]) {
    const json = await safeFetch(sourceEndpoints[source])
    if (json) return json
  }
  
  // Default ke otakudesu
  const res = await fetch(`${BASE_URL}/server/${serverId}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch stream server')
  return res.json()
}

// Kuramanime special watch endpoint (butuh ID dan slug)
export async function getKuramanimeWatch(id: string, slug: string, episode: number) {
  const json = await safeFetch(`${BASE_URL}/kura/watch/${id}/${slug}/${episode}`)
  return json
}

// ===========================================
// DONGHUA DETAIL & EPISODE FUNCTIONS
// ===========================================

export async function getDonghuaDetail(slug: string, source?: string) {
  const sourceEndpoints: Record<string, string> = {
    donghua: `${BASE_URL}/donghua/detail/${slug}`,
    donghub: `${BASE_URL}/donghub/detail/${slug}`,
  }
  
  if (source && sourceEndpoints[source]) {
    const json = await safeFetch(sourceEndpoints[source])
    if (json && (json.title || json.data?.title)) {
      return { ...json, source }
    }
  }
  
  for (const [src, endpoint] of Object.entries(sourceEndpoints)) {
    const json = await safeFetch(endpoint)
    if (json && (json.title || json.data?.title)) {
      return { ...json, source: src }
    }
  }
  
  throw new Error('Failed to fetch donghua detail')
}

export async function getDonghuaEpisode(slug: string, source?: string) {
  const sourceEndpoints: Record<string, string> = {
    donghua: `${BASE_URL}/donghua/episode/${slug}`,
    donghub: `${BASE_URL}/donghub/episode/${slug}`,
  }
  
  if (source && sourceEndpoints[source]) {
    const json = await safeFetch(sourceEndpoints[source])
    if (json) return { ...json, source }
  }
  
  for (const [src, endpoint] of Object.entries(sourceEndpoints)) {
    const json = await safeFetch(endpoint)
    if (json && (json.data || json.streaming || json.title)) {
      return { ...json, source: src }
    }
  }
  
  throw new Error('Failed to fetch donghua episode')
}

// ===========================================
// SEARCH FUNCTIONS - SEMUA SUMBER
// ===========================================

// Search anime from ALL sources
export async function searchAnime(keyword: string) {
  const encodedKeyword = encodeURIComponent(keyword)
  
  const results = await Promise.allSettled([
    safeFetch(`${BASE_URL}/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'otakudesu') : []
    ),
    safeFetch(`${BASE_URL}/samehadaku/search?q=${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'samehadaku') : []
    ),
    safeFetch(`${BASE_URL}/animasu/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'animasu') : []
    ),
    safeFetch(`${BASE_URL}/oploverz/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'oploverz') : []
    ),
    safeFetch(`${BASE_URL}/alqanime/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'alqanime') : []
    ),
    safeFetch(`${BASE_URL}/winbu/search?q=${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'winbu') : []
    ),
    safeFetch(`${BASE_URL}/kura/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'kuramanime') : []
    ),
    safeFetch(`${BASE_URL}/animesail/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'animesail') : []
    ),
    safeFetch(`${BASE_URL}/stream/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'stream') : []
    ),
    safeFetch(`${BASE_URL}/animekuindo/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'animekuindo') : []
    ),
    safeFetch(`${BASE_URL}/nimegami/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'nimegami') : []
    ),
    safeFetch(`${BASE_URL}/anoboy/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'anoboy') : []
    ),
    safeFetch(`${BASE_URL}/kusonime/search/${encodedKeyword}`).then(json => 
      json ? normalizeAnimeList(json.data || json, 'kusonime') : []
    ),
  ])
  
  const allAnime: AnimeItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const anime of result.value) {
        const normalizedTitle = anime.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && anime.title && anime.poster) {
          seenTitles.add(normalizedTitle)
          allAnime.push(anime)
        }
      }
    }
  }
  
  return { data: allAnime }
}

// Search donghua from ALL sources
export async function searchDonghua(keyword: string, page = 1) {
  const encodedKeyword = encodeURIComponent(keyword)
  
  const results = await Promise.allSettled([
    safeFetch(`${BASE_URL}/donghua/search/${encodedKeyword}/${page}`).then(json => 
      json ? normalizeDonghuaList(json.data || json, 'donghua') : []
    ),
    safeFetch(`${BASE_URL}/donghub/search/${encodedKeyword}`).then(json => 
      json ? normalizeDonghuaList(json.data || json, 'donghub') : []
    ),
  ])
  
  const allDonghua: DonghuaItem[] = []
  const seenTitles = new Set<string>()
  
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      for (const donghua of result.value) {
        const normalizedTitle = donghua.title.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (!seenTitles.has(normalizedTitle) && donghua.title && donghua.poster) {
          seenTitles.add(normalizedTitle)
          allDonghua.push(donghua)
        }
      }
    }
  }
  
  return { data: allDonghua }
}

// ===========================================
// GENRE FUNCTIONS
// ===========================================

export async function getAnimeGenres() {
  const res = await fetch(`${BASE_URL}/genre`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to fetch genres')
  return res.json()
}

export async function getDonghuaGenres() {
  const res = await fetch(`${BASE_URL}/donghua/genres`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to fetch donghua genres')
  return res.json()
}

export async function getAnimeByGenre(genreSlug: string, page = 1) {
  const json = await safeFetch(`${BASE_URL}/genre/${genreSlug}?page=${page}`)
  return { data: json ? normalizeAnimeList(json.data || json, 'otakudesu') : [] }
}

export async function getDonghuaByGenre(genreSlug: string, page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghua/genres/${genreSlug}/${page}`)
  return { data: json ? normalizeDonghuaList(json.data || json, 'donghua') : [] }
}

// ===========================================
// ADDITIONAL FUNCTIONS
// ===========================================

export async function getAllAnime() {
  const res = await fetch(`${BASE_URL}/unlimited`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch all anime')
  const json = await res.json()
  return { data: normalizeAnimeList(json.data || json, 'otakudesu') }
}

export async function getDonghuaHome(page = 1) {
  const json = await safeFetch(`${BASE_URL}/donghua/home/${page}`)
  return { data: json ? normalizeDonghuaList(json, 'donghua') : [] }
}

export async function getAnimeSchedule() {
  const json = await safeFetch(`${BASE_URL}/schedule`)
  return json
}

export async function getDonghuaSchedule() {
  const json = await safeFetch(`${BASE_URL}/donghua/schedule`)
  return json
}

// ===========================================
// TOTAL COUNT FUNCTIONS
// ===========================================

export async function getAnimeTotalCount(type: 'ongoing' | 'complete') {
  try {
    const promises: Promise<number>[] = []
    
    const sources = type === 'ongoing' 
      ? [
          () => safeFetch(`${BASE_URL}/ongoing-anime?page=1`),
          () => safeFetch(`${BASE_URL}/samehadaku/ongoing?page=1`),
          () => safeFetch(`${BASE_URL}/animasu/ongoing?page=1`),
          () => safeFetch(`${BASE_URL}/oploverz/ongoing?page=1`),
          () => safeFetch(`${BASE_URL}/alqanime/ongoing?page=1`),
          () => safeFetch(`${BASE_URL}/winbu/ongoing?page=1`),
          () => safeFetch(`${BASE_URL}/kura/quick/ongoing?page=1`),
        ]
      : [
          () => safeFetch(`${BASE_URL}/complete-anime?page=1`),
          () => safeFetch(`${BASE_URL}/samehadaku/completed?page=1`),
          () => safeFetch(`${BASE_URL}/animasu/completed?page=1`),
          () => safeFetch(`${BASE_URL}/oploverz/completed?page=1`),
          () => safeFetch(`${BASE_URL}/alqanime/completed?page=1`),
          () => safeFetch(`${BASE_URL}/winbu/completed?page=1`),
          () => safeFetch(`${BASE_URL}/kura/quick/finished?page=1`),
        ]
    
    for (const fetchFn of sources) {
      promises.push(
        fetchFn().then(json => {
          if (!json) return 0
          const list = normalizeAnimeList(json.data || json, 'count')
          return list.length * 10 // Estimate 10 pages per source
        }).catch(() => 0)
      )
    }
    
    const results = await Promise.all(promises)
    return results.reduce((a, b) => a + b, 0)
  } catch {
    return 0
  }
}

export async function getDonghuaTotalCount(type: 'ongoing' | 'completed' | 'latest') {
  try {
    const sources = {
      ongoing: [
        () => safeFetch(`${BASE_URL}/donghua/ongoing/1`),
        () => safeFetch(`${BASE_URL}/donghub/latest?page=1`),
        () => safeFetch(`${BASE_URL}/kura/quick/donghua?page=1`),
        () => safeFetch(`${BASE_URL}/animesail/donghua?page=1`),
      ],
      completed: [
        () => safeFetch(`${BASE_URL}/donghua/completed/1`),
        () => safeFetch(`${BASE_URL}/donghub/popular?page=1`),
      ],
      latest: [
        () => safeFetch(`${BASE_URL}/donghua/latest/1`),
        () => safeFetch(`${BASE_URL}/donghub/latest?page=1`),
      ],
    }
    
    const promises = sources[type].map(fetchFn =>
      fetchFn().then(json => {
        if (!json) return 0
        const list = normalizeDonghuaList(json.data || json, 'count')
        return list.length * 10
      }).catch(() => 0)
    )
    
    const results = await Promise.all(promises)
    return results.reduce((a, b) => a + b, 0)
  } catch {
    return 0
  }
}

// ===========================================
// TYPES
// ===========================================

export interface AnimeItem {
  title: string
  slug: string
  poster: string
  episode?: string
  rating?: string
  status?: string
  source: string
}

export interface DonghuaItem {
  title: string
  slug: string
  poster: string
  episode?: string
  rating?: string
  status?: string
  source: string
}
