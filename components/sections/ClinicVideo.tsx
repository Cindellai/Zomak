'use client'

import { useEffect, useRef } from 'react'

type ClinicVideoProps = {
  label: string
  poster?: string
  src: string
  className?: string
  loop?: boolean
}

export function ScrollVideo({ label, poster, src, className, loop }: ClinicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || typeof IntersectionObserver === 'undefined') return

    let resumeOnEntry = true
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.25) {
        if (!video.paused) {
          resumeOnEntry = !video.ended
          video.pause()
        }
        return
      }

      if (resumeOnEntry && !reducedMotion.matches) {
        resumeOnEntry = false
        void video.play().catch((error: unknown) => {
          // Retry on re-entry if the browser requires interaction before autoplay.
          if (error instanceof DOMException && error.name === 'NotAllowedError') {
            resumeOnEntry = true
          }
        })
      }
    }, { threshold: 0.25 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      aria-label={label}
      className={className}
      controls
      loop={loop}
      playsInline
      poster={poster}
      preload="none"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support embedded video.
    </video>
  )
}

export function ClinicVideo(props: Omit<ClinicVideoProps, 'className' | 'loop'>) {
  return (
    <section className="bg-white py-8 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <ScrollVideo
          {...props}
          className="block aspect-[4/3] w-full bg-[#333333] object-cover sm:aspect-video sm:rounded-[20px] sm:shadow-sm"
        />
      </div>
    </section>
  )
}
