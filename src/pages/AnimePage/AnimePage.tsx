import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import axios from 'axios'
import { api } from '@/shared/api/axios'
import { cn, getAssetUrl, type FetchState } from '@/shared/lib'
import { glass } from '@/shared/config/glass'
import type { Anime } from '@/entities/anime'

export default function AnimePage() {
  const { slug } = useParams<{ slug: string }>()
  const [state, setState] = useState<FetchState<Anime>>({ status: 'loading' })

  useEffect(() => {
    if (!slug) return

    let active = true

    api
      .get<Anime>(`/anime/${slug}`)
      .then((res) => {
        if (active) setState({ status: 'success', data: res.data })
      })
      .catch((err: unknown) => {
        if (!active) return
        if (axios.isAxiosError<{ detail?: string }>(err)) {
          setState({
            status: 'error',
            error: err.response?.data?.detail ?? 'Failed to load anime',
          })
        } else {
          setState({
            status: 'error',
            error: err instanceof Error ? err.message : 'Failed to load anime',
          })
        }
      })

    return () => {
      active = false
    }
  }, [slug])

  const currentState: FetchState<Anime> = !slug
    ? { status: 'error', error: 'Anime not found' }
    : state

  if (currentState.status === 'loading') {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="size-8 animate-spin text-violet-400" />
      </div>
    )
  }

  if (currentState.status === 'error') {
    return (
      <div className="flex flex-col items-start gap-4">
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-300">
          Error: {currentState.error}
        </div>
        <Link to="/" className="text-sm text-violet-400 hover:text-cyan-300">
          ← Back to home
        </Link>
      </div>
    )
  }

  const anime = currentState.data

  return (
    <article className={cn(glass, 'flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:p-8')}>
      <div className="aspect-[2/3] w-48 shrink-0 overflow-hidden rounded-2xl">
        <img src={getAssetUrl(anime.image)} alt={anime.title} className="size-full object-cover" />
      </div>
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-white">{anime.title}</h1>
        <p className="mt-1 text-sm text-zinc-500">{anime.genres.join(' · ')}</p>
        <p className="mt-4 text-zinc-300">{anime.description}</p>
        <p className="mt-4 font-mono text-lg text-violet-300">
          ★ {anime.rating.toFixed(1)}{' '}
          <span className="text-xs text-zinc-500">({anime.ratingCount})</span>
        </p>
        <Link to="/" className="mt-6 text-sm text-violet-400 hover:text-cyan-300">
          ← Back to home
        </Link>
      </div>
    </article>
  )
}