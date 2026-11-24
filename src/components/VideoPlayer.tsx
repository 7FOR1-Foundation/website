'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { youtubeEmbedUrl, youtubeThumbnail, youtubeWatchUrl } from '@/lib/youtube'

/**
 * A YouTube video that loads only when the reader presses play. Until then the
 * page shows YouTube's thumbnail, so readers on mobile data don't download the
 * player (over 1 MB) for a video they may not watch.
 */
export function VideoPlayer({ id, start, title }: { id: string; start?: number | null; title: string }) {
  const [playing, setPlaying] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)

  // The play button disappears, so keyboard and screen reader users continue from the player.
  useEffect(() => {
    if (playing) frame.current?.focus()
  }, [playing])

  return (
    <figure className="mt-10 max-w-4xl">
      <div className="video-frame relative aspect-video overflow-hidden rounded-xl bg-ink">
        {playing ? (
          <iframe
            ref={frame}
            src={youtubeEmbedUrl(id, start)}
            title={`Video: ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <Image
              src={youtubeThumbnail(id)}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-600 shadow-lg ring-4 ring-white/80 transition-transform group-hover:scale-105 group-focus-visible:scale-105">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-white">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </span>
            <span className="sr-only">Play video: {title}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm">
        The video plays from YouTube.{' '}
        <a href={youtubeWatchUrl(id)} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 underline">
          Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  )
}
