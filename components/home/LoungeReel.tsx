'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface LoungeReelProps {
  src: string
  poster: string
  alt: string
  /** Names this reel on its pause button, e.g. "pool night". */
  label: string
}

/** Silent looping reel. The poster stays when the visitor prefers reduced motion. */
export default function LoungeReel({ src, poster, alt, label }: LoungeReelProps) {
  const frame = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [motionOk, setMotionOk] = useState(false)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotionOk(!query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Download only once the reel nears the screen, and stop playing when it leaves.
  useEffect(() => {
    if (!frame.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setLoaded(true)
    }, { rootMargin: '200px' })
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  const showVideo = motionOk && loaded

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (visible && !paused) {
      // Blocked autoplay (e.g. iOS low power mode) offers a play button. Ignore the
      // abort that a quick scroll past causes, so the reel resumes when it returns.
      el.play().catch((error: DOMException) => {
        if (error.name === 'NotAllowedError') setPaused(true)
      })
    }
    else el.pause()
  }, [visible, paused, showVideo])

  return (
    <figure ref={frame} className="lounge-reel">
      <Image src={poster} alt={alt} fill sizes="(min-width: 1328px) 400px, (min-width: 768px) 31vw, 45vw" className="object-cover" />
      {showVideo && (
        <>
          <video ref={video} src={src} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
          <button type="button" onClick={() => setPaused(value => !value)} aria-label={`${paused ? 'Play' : 'Pause'} ${label} video`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d={paused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} />
            </svg>
          </button>
        </>
      )}
      <figcaption>{label}</figcaption>
    </figure>
  )
}
