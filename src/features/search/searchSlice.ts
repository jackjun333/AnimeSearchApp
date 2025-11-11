import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store'
import { searchAnime } from '../../api/jikan'
import type { Anime, SearchResponse } from '../../types/anime'

type SearchState = {
  query: string
  page: number
  limit: number
  results: Anime[]
  total: number
  hasNextPage: boolean
  loading: boolean
  error?: string
}

const initialState: SearchState = {
  query: '',
  page: 1,
  limit: 12,
  results: [],
  total: 0,
  hasNextPage: false,
  loading: false,
}

export const fetchAnimeSearch = createAsyncThunk<
  { results: Anime[]; total: number; hasNextPage: boolean },
  void,
  { state: RootState }
>('search/fetchAnimeSearch', async (_void, thunkApi) => {
  const { signal, getState } = thunkApi
  const state = getState() as RootState
  const searchState = state.search as SearchState
  const { query, page, limit } = searchState

  const json = (await searchAnime(
    { q: query, page, limit },
    signal
  )) as SearchResponse
  return {
    results: json.data,
    total: json.pagination.items.total,
    hasNextPage: json.pagination.has_next_page,
  }
})

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload
      state.page = 1
    },
    nextPage(state) {
      state.page += 1
    },
    prevPage(state) {
      state.page = Math.max(1, state.page - 1)
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = Math.max(1, action.payload)
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload
      state.page = 1
    },
    clearResults(state) {
      state.results = []
      state.total = 0
      state.hasNextPage = false
      state.error = undefined
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeSearch.pending, (state) => {
        state.loading = true
        state.error = undefined
      })
      .addCase(fetchAnimeSearch.fulfilled, (state, action) => {
        state.loading = false
        state.results = action.payload.results
        state.total = action.payload.total
        state.hasNextPage = action.payload.hasNextPage
      })
      .addCase(fetchAnimeSearch.rejected, (state, action) => {
        state.loading = false
        if (action.error.name === 'AbortError') return
        state.error = action.error.message || 'Unknown error'
      })
  },
})

export const { setQuery, nextPage, prevPage, setPage, setLimit, clearResults } = searchSlice.actions
export default searchSlice.reducer