export type Anime = {
    mal_id: number
    url: string
    images: {
      jpg?: { image_url?: string; large_image_url?: string }
      webp?: { image_url?: string; large_image_url?: string }
    }
    title: string
    title_english?: string | null
    synopsis?: string | null
    score?: number | null
    rank?: number | null
    popularity?: number | null
    episodes?: number | null
    duration?: string | null
    year?: number | null
    status?: string | null
    rating?: string | null
    type?: string | null
  }
  
  export type Pagination = {
    last_visible_page: number
    has_next_page: boolean
    current_page?: number
    items: {
      count: number
      total: number
      per_page: number
    }
  }
  
  export type SearchResponse = {
    data: Anime[]
    pagination: Pagination
  }
  
  export type DetailResponse = {
    data: Anime
  }