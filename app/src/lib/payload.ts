import config from '@payload-config'
import { getPayload } from 'payload'

import type { Media } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config })

/** A populated relationship, or null when it is only an ID (or empty). */
export function asDoc<T extends object>(value: number | string | T | null | undefined): T | null {
  return value && typeof value === 'object' ? value : null
}

export type ImageInfo = { src: string; alt: string; width?: number; height?: number }

/**
 * Payload returns absolute URLs (serverURL + /api/media/file/...). Our own uploads are
 * served by this app, so use the path: next/image then treats them as local images
 * and they keep working on any domain or port.
 */
function toSiteRelative(url: string): string {
  if (!/^https?:\/\//i.test(url)) return url
  try {
    const parsed = new URL(url)
    return parsed.pathname.startsWith('/api/media/file/') ? parsed.pathname + parsed.search : url
  } catch {
    return url
  }
}

/** Resolves an upload field to a URL, preferring a generated size. */
export function image(
  value: number | Media | null | undefined,
  size?: 'thumbnail' | 'card' | 'hero',
): ImageInfo | null {
  const media = asDoc(value)
  if (!media) return null
  const sized = size ? media.sizes?.[size] : undefined
  const src = sized?.url || media.url
  if (!src) return null
  return {
    src: toSiteRelative(src),
    alt: media.alt ?? '',
    width: (sized?.width ?? media.width) || undefined,
    height: (sized?.height ?? media.height) || undefined,
  }
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
