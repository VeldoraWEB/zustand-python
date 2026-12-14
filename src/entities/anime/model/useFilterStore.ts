import { create } from 'zustand'

type FilterState = {
  genre: string
  minRating: number
  setGenre: (genre: string) => void
  setMinRating: (rating: number) => void
  reset: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
  genre: 'All',
  minRating: 0,
  setGenre: (genre) => set({ genre }),
  setMinRating: (minRating) => set({ minRating }),
  reset: () => set({ genre: 'All', minRating: 0 }),
}))