import { Loader2 } from 'lucide-react'
import { useAnimeList, useFilterStore, AnimeCard } from '@/entities/anime'
import { FilterBar } from '@/features/filter-anime'
import HeroBanner from './HeroBanner'

export default function HomePage() {
  const state = useAnimeList()
  const genre = useFilterStore((s) => s.genre)
  const minRating = useFilterStore((s) => s.minRating)

  const filtered =
    state.status === 'success'
      ? state.data.filter((a) => {
          const byGenre = genre === 'All' || a.genres.includes(genre)
          const byRating = a.rating >= minRating
          return byGenre && byRating
        })
      : []

  return (
    <div className="flex flex-col gap-12">
      <HeroBanner />

      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white">Featured</h2>
          <FilterBar />
        </div>

        {state.status === 'loading' && (
          <div className="flex justify-center py-12">
            <Loader2 className="size-8 animate-spin text-violet-400" />
          </div>
        )}

        {state.status === 'error' && (
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-300">
            Error: {state.error}
          </div>
        )}

        {state.status === 'success' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.length === 0 ? (
              <p className="text-sm text-zinc-500">No titles match your filter.</p>
            ) : (
              filtered.map((anime) => <AnimeCard key={anime.id} anime={anime} />)
            )}
          </div>
        )}
      </section>
    </div>
  )
}