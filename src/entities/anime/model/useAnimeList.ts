import { useEffect, useState } from 'react'
import { type FetchState } from '@/shared/lib'
import { fetchAnimeList } from '../api/animeApi'
import type { Anime } from './types'

export function useAnimeList() {
  const [state, setState] = useState<FetchState<Anime[]>>({ status: 'loading' })

  useEffect(() => {
    let active = true

    fetchAnimeList()
      .then((data) => {
        if (active) setState({ status: 'success', data })
      })
      .catch((err: unknown) => {
        if (active) {
          setState({
            status: 'error',
            error: err instanceof Error ? err.message : 'Failed to load anime',
          })
        }
      })

    return () => {
      active = false
    }
  }, [])

  return state
}