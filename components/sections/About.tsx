'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { homeActionPrimary } from '@/components/ui/homeActionStyles'
import type { HomepageContent } from '@/lib/sanity/homepage'

const fallbackStatement = 'One trusted network of medical clinics across Calgary and Cochrane, offering family medicine, walk-in access and selected specialist services through coordinated, patient-centred care.'

export function About({ content }: { content?: HomepageContent['about'] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const updateProgress = () => {
      const section = sectionRef.current
      if (!section) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setScrollProgress(1)
        return
      }

      // The section is taller than the screen and its content stays pinned, so the reveal plays out
      // across that whole scroll: it starts as the section enters and finishes just before it un-pins.
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 1
      const start = viewportHeight * 0.45
      const distance = rect.height - viewportHeight * 0.75
      const progress = (start - rect.top) / Math.max(1, distance)

      setScrollProgress(Math.max(0, Math.min(1, progress)))
    }

    const requestUpdate = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  const statement = content?.statement || fallbackStatement
  const words = statement.split(/\s+/)
  const totalLetters = words.reduce((count, word) => count + word.length, 0)
  const FADE_SPAN = 18
  const revealedLetters = scrollProgress * (totalLetters + FADE_SPAN)
  let letterIndex = 0

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-about-heading"
      className="relative h-[170svh] bg-white antialiased motion-reduce:h-auto lg:h-[200svh]"
    >
      <div className="sticky top-0 flex min-h-svh items-center py-20 motion-reduce:static motion-reduce:min-h-0 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[52rem] px-5 text-center sm:px-6 lg:max-w-[70rem]">
        <h2 id="home-about-heading" className="text-base font-medium text-teal-text sm:text-lg">
          {content?.eyebrow || 'About Us'}
        </h2>
        <p className="mt-5 font-serif text-[30px] font-normal leading-[1.28] tracking-tight text-ink sm:text-[40px] lg:text-[52px]">
          <span className="sr-only">{statement}</span>
          {words.map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap" aria-hidden="true">
              {word.split('').map((letter, index) => {
                const amount = Math.max(0, Math.min(1, (revealedLetters - letterIndex++) / FADE_SPAN))

                return (
                  <span key={index} style={{ opacity: 0.16 + amount * 0.84 }}>
                    {letter}
                  </span>
                )
              })}
              {wordIndex < words.length - 1 ? '\u00a0' : null}
            </span>
          ))}
        </p>
        <Link href={content?.buttonHref || '/about'} className={`${homeActionPrimary} mt-9 sm:mt-10`}>
          {content?.buttonLabel || 'More About Us'}
          <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} aria-hidden="true" />
        </Link>
      </div>
      </div>
    </section>
  )
}
