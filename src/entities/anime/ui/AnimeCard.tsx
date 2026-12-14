import { Link } from 'react-router-dom'
import { cn, getAssetUrl } from '@/shared/lib'
import { glass } from '@/shared/config/glass'
import type { Anime } from '../model/types'

type Props = {
  anime: Anime
}

export default function AnimeCard({ anime }: Props) {
  return (
    <Link
      to={`/anime/${anime.slug}`}
      className={cn(
        glass,
        'group flex gap-4 rounded-2xl p-3 transition hover:border-violet-500/30',
      )}
    >
      <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-xl">
        <img
          src={getAssetUrl(anime.image)}
          alt={anime.title}
          className="size-full object-cover transition group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1 py-1">
        <h3 className="font-semibold text-white">{anime.title}</h3>
        <p className="mt-1 text-xs text-zinc-500">{anime.genres.join(' · ')}</p>
        <p className="mt-2 font-mono text-sm text-violet-300">
          ★ {anime.rating.toFixed(1)}
        </p>
      </div>
    </Link>
  )
}