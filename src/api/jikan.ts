const BASE_URL = 'https://api.jikan.moe/v4'

export async function searchAnime(params: { q: string; page: number; limit: number }, signal?: AbortSignal) {
  const url = new URL(`${BASE_URL}/anime`)
  if (params.q) url.searchParams.set('q', params.q)
  url.searchParams.set('page', String(params.page))
  url.searchParams.set('limit', String(params.limit))
  // order by popularity to keep results consistent when paginating
  url.searchParams.set('order_by', 'popularity')
  url.searchParams.set('sort', 'asc')

  const res = await fetch(url.toString(), { signal })
  if (!res.ok) throw new Error(`Search failed: ${res.status}`)
  return res.json()
}

export async function getAnimeById(id: number, signal?: AbortSignal) {
  const res = await fetch(`${BASE_URL}/anime/${id}/full`, { signal })
  if (!res.ok) throw new Error(`Fetch detail failed: ${res.status}`)
  return res.json()
}