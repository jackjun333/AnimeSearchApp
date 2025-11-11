import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../store'
import { getAnimeById } from '../../api/jikan'
import type { Anime, DetailResponse } from '../../types/anime'

type AnimeState = {
  byId: Record<number, Anime>
  loadingById: Record<number, boolean>
  errorById: Record<number, string | undefined>
}

const initialState: AnimeState = {
  byId: {},
  loadingById: {},
  errorById: {},
}

export const fetchAnimeById = createAsyncThunk<{ anime: Anime; id: number }, number, { state: RootState }>(
  'anime/fetchById',
  async (id, { signal }) => {
    const json = (await getAnimeById(id, signal)) as DetailResponse
    return { anime: json.data, id }
  }
)

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeById.pending, (state, action) => {
        const id = action.meta.arg
        state.loadingById[id] = true
        state.errorById[id] = undefined
      })
      .addCase(fetchAnimeById.fulfilled, (state, action) => {
        const { id, anime } = action.payload
        state.byId[id] = anime
        state.loadingById[id] = false
      })
      .addCase(fetchAnimeById.rejected, (state, action) => {
        const id = action.meta.arg
        state.loadingById[id] = false
        if (action.error.name === 'AbortError') return
        state.errorById[id] = action.error.message || 'Unknown error'
      })
  },
})

export default animeSlice.reducer