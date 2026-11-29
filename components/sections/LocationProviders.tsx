'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

import type { Provider } from '@/data/providers'

const controlClass =
  'grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:bg-white disabled:text-ink/35 disabled:ring-1 disabled:ring-inset disabled:ring-ink/15'

/** Plain-language availability: accepting status for family physicians, "Referral only" for specialists. */
function formatStatus(status: string) {
  if (status === 'Accepting New Patients and Walk-ins') return 'Accepting new patients and walk-ins'
  if (status === 'Accepting New Patients') return 'Accepting new patients'
  if (status === 'Case-by-Case') return 'New patients case-by-case'
  if (status === 'Referral Required') return 'Referral only'
  if (status === 'Call Clinic for Availability') return 'Call the clinic for availability'
  return status
}

/** Clinic page doctors, shown as a swipeable carousel with arrow controls. */
export function LocationProviders({ providers }: { providers: Provider[] }) {
  const railRef = useRef<HTMLUListElement>(null)
  const [canScroll, setCanScroll] = useState({ previous: false, next: false })

  // Doctors who rotate across every clinic go last.
  const orderedProviders = [...providers].sort(
    (a, b) => Number(a.location === 'All Zomak Locations') - Number(b.location === 'All Zomak Locations')
  )

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const update = () =>
      setCanScroll({ previous: rail.scrollLeft > 1, next: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1 })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    rail.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', update)
    }
  }, [])

  function move(direction: number) {
    const rail = railRef.current
    const first = rail?.children[0]
    const second = rail?.children[1]
    if (!rail || !first) return
    const step = second ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : first.getBoundingClientRect().width
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    rail.scrollBy({ left: step * direction, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  if (!providers.length) return null
  const showControls = canScroll.previous || canScroll.next

  return (
    <section id="providers" aria-labelledby="providers-heading" className="scroll-mt-24 bg-white px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex items-end justify-between gap-6">
          <h2 id="providers-heading" className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-tight text-ink">
            Physicians at this clinic
          </h2>
          {showControls && (
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" aria-label="Previous physicians" aria-controls="providers-carousel" disabled={!canScroll.previous} onClick={() => move(-1)} className={controlClass}>
                <ChevronLeft size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next physicians" aria-controls="providers-carousel" disabled={!canScroll.next} onClick={() => move(1)} className={controlClass}>
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <ul
          ref={railRef}
          id="providers-carousel"
          aria-label="Physicians at this clinic"
          className="mt-8 grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-5 overflow-x-auto pb-1 [scrollbar-width:none] sm:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-2.5rem)/3)] xl:auto-cols-[calc((100%-3.75rem)/4)] [&::-webkit-scrollbar]:hidden"
        >
          {orderedProviders.map((provider) => (
            <li key={provider.slug} className="min-w-0 snap-start">
              <Link href={`/doctors/${provider.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-ink no-underline transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(16,42,50,0.10)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-mint">
                  {provider.image ? (
                    <img src={provider.image} alt={provider.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-serif text-4xl text-teal-text" aria-label={`${provider.name} photo forthcoming`}>
                      {provider.name.split(' ').slice(1).map((part) => part[0]).join('')}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[13px] font-medium text-teal-text">{provider.role}</p>
                  <h3 className="mt-1 font-serif text-[20px] font-normal leading-snug transition-colors group-hover:text-teal-text">{provider.name}</h3>
                  {provider.credentials && (
                    <p className="mt-1 line-clamp-1 text-[13px] text-ink" title={provider.credentials}>
                      {provider.credentials}
                    </p>
                  )}
                  <p className="mt-3 text-[14px] text-ink">{formatStatus(provider.status)}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-medium text-ink">
                    View profile
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
