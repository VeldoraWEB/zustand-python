import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import axios from 'axios'
import { api } from '@/shared/api/axios'
import { type FetchState } from '@/shared/lib'
import { useFilterStore, type Anime } from '@/entities/anime'
import MyListItem from './MyListItem'

export default function MyListPage() {
  const [state, setState] = useState<FetchState<Anime[]>>({ status: 'loading' })
  const genre = useFilterStore((s) => s.genre)
  const minRating = useFilterStore((s) => s.minRating)

  useEffect(() => {
    let active = true

    api
      .get<Anime[]>('/my-list')
      .then((res) => {
        if (active) setState({ status: 'success', data: res.data })
      })
      .catch((err: unknown) => {
        if (!active) return
        if (axios.isAxiosError<{ detail?: string }>(err)) {
          setState({
            status: 'error',
            error: err.response?.data?.detail ?? 'Failed to load list',
          })
        } else {
          setState({
            status: 'error',
            error: err instanceof Error ? err.message : 'Failed to load list',
          })
        }
      })

    return () => {
      active = false
    }
  }, [])

  const handleRemove = (id: number) => {
    setState((prev) =>
      prev.status === 'success'
        ? { status: 'success', data: prev.data.filter((a) => a.id !== id) }
        : prev,
    )
  }

  if (state.status === 'loading') {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-violet-400" />
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-300">
        Error: {state.error}
      </div>
    )
  }

  const list = state.data.filter((a) => {
    const byGenre = genre === 'All' || a.genres.includes(genre)
    return byGenre && a.rating >= minRating
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">My List</h1>
        <p className="mt-1.5 text-sm text-zinc-500">{list.length} saved titles</p>
      </div>

      {list.length === 0 ? (
        <p className="text-sm text-zinc-500">Your list is empty.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((anime) => (
            <li key={anime.id}>
              <MyListItem anime={anime} onRemove={() => handleRemove(anime.id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}