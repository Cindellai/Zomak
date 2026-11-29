'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealState = 'idle' | 'hidden' | 'shown'

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'

/**
 * Fades its content up when it scrolls into view.
 * Server HTML renders fully visible (no-JS, crawlers and slow devices see everything); only content that starts
 * below the fold is hidden after mount, so nothing already on screen ever flashes. Reduced-motion users get no effect.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<RevealState>('idle')

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return

    setState('hidden')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setState('shown')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const style =
    state === 'hidden'
      ? { opacity: 0, transform: 'translateY(28px)' }
      : state === 'shown'
        ? { opacity: 1, transform: 'none', transition: `opacity 750ms ${EASE} ${delay}ms, transform 750ms ${EASE} ${delay}ms` }
        : undefined

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
