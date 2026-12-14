import { useFilterStore } from '@/entities/anime'

const GENRES = ['All', 'Action', 'Adventure', 'Drama', 'Thriller', 'Mystery']

export default function FilterBar() {
  const genre = useFilterStore((s) => s.genre)
  const minRating = useFilterStore((s) => s.minRating)
  const setGenre = useFilterStore((s) => s.setGenre)
  const setMinRating = useFilterStore((s) => s.setMinRating)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200 outline-none"
      >
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2 text-xs text-zinc-400">
        Min rating:
        <input
          type="number"
          min={0}
          max={10}
          step={0.5}
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="w-16 rounded-lg border border-white/10 bg-zinc-900 px-2 py-1 text-sm text-white outline-none"
        />
      </label>
    </div>
  )
}