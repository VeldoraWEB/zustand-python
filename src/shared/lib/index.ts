export { cn } from './cn'
export type { FetchState } from './async'

export function getAssetUrl(path: string): string {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return path.startsWith('/') ? path : `/${path}`
}