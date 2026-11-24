/**
 * YouTube links on blog posts (podcast episodes). Accepts the links people
 * copy from YouTube — watch, youtu.be, Shorts, live and embed links — and
 * returns the 11-character video id, or null if it isn't a YouTube video link.
 */
const ID = /^[A-Za-z0-9_-]{11}$/

/** Parses a link, adding https:// when it was pasted without it ("youtu.be/…"). */
const parse = (link: string): URL | null => {
  const text = link.trim()
  try {
    return new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`)
  } catch {
    return null
  }
}

export function youtubeId(link?: string | null): string | null {
  if (!link) return null
  const url = parse(link)
  if (!url) return null
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '')
  let id: string | null = null
  if (host === 'youtu.be') {
    id = url.pathname.split('/')[1] ?? null
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v')
    else {
      const [, kind, value] = url.pathname.split('/')
      if (kind === 'shorts' || kind === 'live' || kind === 'embed') id = value ?? null
    }
  }
  return id && ID.test(id) ? id : null
}

/** Start time in seconds from a link's "t" or "start" parameter, e.g. t=90 or t=1m30s. */
export function youtubeStart(link?: string | null): number | null {
  if (!link) return null
  try {
    const url = parse(link)
    if (!url) return null
    const t = url.searchParams.get('t') ?? url.searchParams.get('start')
    if (!t) return null
    if (/^\d+$/.test(t)) return Number(t) || null
    const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)
    if (!m) return null
    const seconds = Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0)
    return seconds || null
  } catch {
    return null
  }
}

export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`
export const youtubeThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
/** youtube-nocookie.com: YouTube's privacy-enhanced player, which sets no tracking cookies until the video plays. */
export const youtubeEmbedUrl = (id: string, start?: number | null) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`
