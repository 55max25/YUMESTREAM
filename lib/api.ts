const BASE_URL = 'https://www.sankavollerei.com/anime'

// Helper to normalize anime data from different API responses
function normalizeAnimeList(data: Record<string, unknown>): AnimeItem[] {
  // Handle different response structures
  const list = data?.animeList || data?.data?.animeList || data?.data || []
  
  if (!Array.isArray(list)) return []
  
  return list.map((item: Record<string, unknown>) => ({
    title: String(item.title || ''),
    slug: String(item.animeId || item.slug || ''),
    poster: String(item.poster || item.thumbnail || ''),
    episode: item.episodes ? `Ep ${item.episodes}` : item.episode ? String(item.episode) : undefined,
    rating: item.rating ? String(item.rating) : undefined,
    status: item.status ? String(item.status) : undefined,
  }))
}

// Helper to normalize donghua data
function normalizeDonghuaList(data: Record<string, unknown>): DonghuaItem[] {
  // Handle different response structures  
  const list = data?.ongoing_donghua || data?.completed_donghua || data?.latest_donghua || 
               data?.data || data?.donghuaList || []
  
  if (!Array.isArray(list)) return []
  
  return list.map((item: Record<string, unknown>) => ({
    title: String(item.title || ''),
    slug: String(item.slug || '').replace(/\/$/, ''), // Remove trailing slash
    poster: String(item.poster || item.thumbnail || ''),
    episode: item.episode ? String(item.episode) : item.episodes ? `Ep ${item.episodes}` : undefined,
    rating: item.rating ? String(item.rating) : undefined,
    status: item.status ? String(item.status) : undefined,
  }))
}

// Anime (Otakudesu) API
export async function getOngoingAnime(page = 1) {
  const res = await fetch(`${BASE_URL}/ongoing-anime?page=${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch ongoing anime')
  const json = await res.json()
  return { data: normalizeAnimeList(json.data || json) }
}

export async function getCompleteAnime(page = 1) {
  const res = await fetch(`${BASE_URL}/complete-anime?page=${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch complete anime')
  const json = await res.json()
  return { data: normalizeAnimeList(json.data || json) }
}

export async function getAnimeDetail(slug: string) {
  const res = await fetch(`${BASE_URL}/anime/${slug}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch anime detail')
  return res.json()
}

export async function getEpisodeDetail(slug: string) {
  const res = await fetch(`${BASE_URL}/episode/${slug}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch episode detail')
  return res.json()
}

export async function getStreamServer(serverId: string) {
  const res = await fetch(`${BASE_URL}/server/${serverId}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch stream server')
  return res.json()
}

export async function searchAnime(keyword: string) {
  const res = await fetch(`${BASE_URL}/search/${encodeURIComponent(keyword)}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to search anime')
  const json = await res.json()
  return { data: normalizeAnimeList(json.data || json) }
}

export async function getAnimeGenres() {
  const res = await fetch(`${BASE_URL}/genre`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to fetch genres')
  return res.json()
}

export async function getAllAnime() {
  const res = await fetch(`${BASE_URL}/unlimited`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch all anime')
  const json = await res.json()
  return { data: normalizeAnimeList(json.data || json) }
}

// Donghua API
export async function getDonghuaHome(page = 1) {
  const res = await fetch(`${BASE_URL}/donghua/home/${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua home')
  const json = await res.json()
  return { data: normalizeDonghuaList(json) }
}

export async function getDonghuaOngoing(page = 1) {
  const res = await fetch(`${BASE_URL}/donghua/ongoing/${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua ongoing')
  const json = await res.json()
  return { data: normalizeDonghuaList(json) }
}

export async function getDonghuaCompleted(page = 1) {
  const res = await fetch(`${BASE_URL}/donghua/completed/${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua completed')
  const json = await res.json()
  return { data: normalizeDonghuaList(json) }
}

export async function getDonghuaLatest(page = 1) {
  const res = await fetch(`${BASE_URL}/donghua/latest/${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua latest')
  const json = await res.json()
  return { data: normalizeDonghuaList(json) }
}

export async function getDonghuaDetail(slug: string) {
  const res = await fetch(`${BASE_URL}/donghua/detail/${slug}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua detail')
  return res.json()
}

export async function getDonghuaEpisode(slug: string) {
  const res = await fetch(`${BASE_URL}/donghua/episode/${slug}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to fetch donghua episode')
  return res.json()
}

export async function searchDonghua(keyword: string, page = 1) {
  const res = await fetch(`${BASE_URL}/donghua/search/${encodeURIComponent(keyword)}/${page}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('Failed to search donghua')
  const json = await res.json()
  return { data: normalizeDonghuaList(json.data || json) }
}

export async function getDonghuaGenres() {
  const res = await fetch(`${BASE_URL}/donghua/genres`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to fetch donghua genres')
  return res.json()
}

// Get total count by fetching pagination info
export async function getAnimeTotalCount(type: 'ongoing' | 'complete') {
  try {
    // Fetch multiple pages to estimate total count
    const promises = []
    for (let page = 1; page <= 10; page++) {
      const endpoint = type === 'ongoing' ? 'ongoing-anime' : 'complete-anime'
      promises.push(
        fetch(`${BASE_URL}/${endpoint}?page=${page}`, { next: { revalidate: 86400 } })
          .then(res => res.ok ? res.json() : null)
          .catch(() => null)
      )
    }
    
    const results = await Promise.all(promises)
    let total = 0
    
    for (const json of results) {
      if (json) {
        const list = normalizeAnimeList(json.data || json)
        if (list.length > 0) {
          total += list.length
        } else {
          break
        }
      }
    }
    
    return total
  } catch {
    return 0
  }
}

export async function getDonghuaTotalCount(type: 'ongoing' | 'completed' | 'latest') {
  try {
    const promises = []
    for (let page = 1; page <= 10; page++) {
      promises.push(
        fetch(`${BASE_URL}/donghua/${type}/${page}`, { next: { revalidate: 86400 } })
          .then(res => res.ok ? res.json() : null)
          .catch(() => null)
      )
    }
    
    const results = await Promise.all(promises)
    let total = 0
    
    for (const json of results) {
      if (json) {
        const list = normalizeDonghuaList(json)
        if (list.length > 0) {
          total += list.length
        } else {
          break
        }
      }
    }
    
    return total
  } catch {
    return 0
  }
}

// Types
export interface AnimeItem {
  title: string
  slug: string
  poster: string
  episode?: string
  rating?: string
  status?: string
  type?: string
  genres?: string[]
}

export interface EpisodeItem {
  title: string
  slug: string
  episode?: string
  date?: string
}

export interface ServerItem {
  name: string
  serverId: string
  quality?: string
}

export interface AnimeDetailData {
  title: string
  poster: string
  synopsis?: string
  rating?: string
  status?: string
  type?: string
  duration?: string
  studio?: string
  season?: string
  genres?: string[]
  episodes?: EpisodeItem[]
  batch?: { slug: string; title: string }
}

export interface DonghuaItem {
  title: string
  slug: string
  poster: string
  episode?: string
  rating?: string
  status?: string
  type?: string
}

export interface DonghuaDetailData {
  title: string
  poster: string
  synopsis?: string
  rating?: string
  status?: string
  type?: string
  duration?: string
  country?: string
  released?: string
  genres?: string[]
  episodes?: EpisodeItem[]
}
