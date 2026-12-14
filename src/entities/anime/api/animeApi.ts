import { api } from '@/shared/api/axios'
import type { Anime } from '../model/types'

export async function fetchAnimeList(): Promise<Anime[]> {
  const { data } = await api.get<Anime[]>('/anime')
  return data
}

export async function fetchAnimeBySlug(slug: string): Promise<Anime> {
  const { data } = await api.get<Anime>(`/anime/${slug}`)
  return data
}